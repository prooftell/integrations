// The check of the selected people: reads them from Attio, checks the first phone number and the first email address
// of each, and saves the results as ProofTell fields on the person. The functions take the two keys and `fetch`, so
// the tests run them as they are. Nothing here logs a person's data.
import {
    type Failure,
    type Fetch,
    type Json,
    type Result,
    runCheck,
    stopsTheRun,
} from "./prooftell"

const ATTIO = "https://api.attio.com"

export type Person = {id: string; phone?: string; email?: string}
export type Choice = {phone: boolean; email: boolean}
export type Totals = {
    /** People for whom at least one check answered and was saved. */
    saved: number
    /** People with nothing to check: no phone number and no email address among what was chosen. */
    empty: number
    /** People none of whose checks answered. */
    failed: number
    /** People checked, whose results Attio did not take. */
    notSaved: number
    /** Set when the run cannot go on: the key, the balance, the organization, or an Attio that saves nothing. */
    stopped?: string
}

/**
 * The fields the app adds to people. Their slugs are HubSpot's property names; never rename one. The email's is the
 * API's `verdict` (deliverable, undeliverable, risky, unknown), which reads better than its `result` (hardbounce, …).
 * A title starts with what the field holds: Attio cuts it after some fifteen characters.
 */
export const FIELDS = [
    {slug: "prooftell_phone_valid", title: "Phone valid (ProofTell)", type: "text"},
    {slug: "prooftell_phone_line_type", title: "Line type (ProofTell)", type: "text"},
    {slug: "prooftell_phone_country", title: "Phone country (ProofTell)", type: "text"},
    {slug: "prooftell_email_verdict", title: "Email result (ProofTell)", type: "text"},
    {slug: "prooftell_email_reason", title: "Email reason (ProofTell)", type: "text"},
    {slug: "prooftell_checked_on", title: "Checked on (ProofTell)", type: "date"},
] as const

const text = (value: unknown) => (typeof value === "string" && value !== "" ? value : undefined)

async function attio(token: string, send: Fetch, method: string, path: string, data?: Json) {
    const response = await send(ATTIO + path, {
        method,
        headers: {Authorization: `Bearer ${token}`, "Content-Type": "application/json"},
        body: data === undefined ? undefined : JSON.stringify(data),
    })
    if (!response.ok) throw new Error(`Attio answered ${response.status}.`)
    return ((await response.json()) as {data: unknown}).data
}

/**
 * Adds the fields people do not have yet, and returns the slugs a result can be saved in: Attio refuses a whole save
 * that names an archived field, and archiving one is the workspace's way to do without it.
 */
export async function prepareFields(token: string, send: Fetch): Promise<Array<string>> {
    const path = "/v2/objects/people/attributes"
    const present = new Set<unknown>()
    const archived = new Set<unknown>()
    const page = 500
    for (let offset = 0; ; offset += page) {
        const attributes = (await attio(
            token,
            send,
            "GET",
            `${path}?limit=${page}&offset=${offset}&show_archived=true`
        )) as Array<Json>
        for (const attribute of attributes) {
            present.add(attribute.api_slug)
            if (attribute.is_archived === true) archived.add(attribute.api_slug)
        }
        if (attributes.length < page) break
    }
    for (const field of FIELDS) {
        if (present.has(field.slug)) continue
        await attio(token, send, "POST", path, {
            data: {
                title: field.title,
                description: "Written by ProofTell.",
                api_slug: field.slug,
                type: field.type,
                is_required: false,
                is_unique: false,
                is_multiselect: false,
                config: {},
            },
        })
    }
    return FIELDS.map((field) => field.slug).filter((slug) => !archived.has(slug))
}

/** The chosen checks whose result has a field to go in: the others would be charged for nothing. */
export const savable = (choice: Choice, fields: Array<string>): Choice => ({
    phone: choice.phone && fields.some((slug) => slug.startsWith("prooftell_phone_")),
    email: choice.email && fields.some((slug) => slug.startsWith("prooftell_email_")),
})

/** Reads the people of these ids with the first phone number and the first email address of each. */
export async function readPeople(
    token: string,
    ids: Array<string>,
    send: Fetch
): Promise<Array<Person>> {
    const records = (await attio(token, send, "POST", "/v2/objects/people/records/query", {
        filter: {record_id: {$in: ids}},
        limit: ids.length,
    })) as Array<{
        id: {record_id: string}
        values: {phone_numbers?: Array<Json>; email_addresses?: Array<Json>}
    }>
    return records.map(({id, values}) => ({
        id: id.record_id,
        phone: text(values.phone_numbers?.[0]?.phone_number),
        email: text(values.email_addresses?.[0]?.email_address),
    }))
}

/** What a person's fields become. A field the new answer does not have is emptied, so no old result stays beside it. */
export function values(phone: Json | undefined, email: Json | undefined, day: string): Json {
    const field = (value: unknown) => text(value) ?? []
    return {
        ...(phone && {
            prooftell_phone_valid: phone.valid === true ? "Yes" : "No",
            prooftell_phone_line_type: field(phone.line_type),
            prooftell_phone_country: field(phone.country_code),
        }),
        ...(email && {
            prooftell_email_verdict: field(email.verdict),
            prooftell_email_reason: field(email.reason),
        }),
        prooftell_checked_on: day,
    }
}

const pause = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms))

/**
 * A check, sent again when the API refused it for its pace: two more tries, a second or two apart. Nothing else is sent
 * again here: a 503 may come after a long wait at the mail server, and a second one would outlast Attio's 30 seconds.
 */
async function checkWithRetry(
    key: string,
    request: Parameters<typeof runCheck>[1],
    send: Fetch,
    wait: typeof pause
): Promise<Result> {
    let result = await runCheck(key, request, send)
    for (let tries = 1; tries < 3 && !result.ok && result.status === 429; tries++) {
        await wait(tries * 1000)
        result = await runCheck(key, request, send)
    }
    return result
}

/** Checks these people and saves the results in `fields`. Small groups only: the caller has 30 seconds. */
export async function checkPeople(
    keys: {prooftell: string; attio: string},
    ids: Array<string>,
    choice: Choice,
    send: Fetch,
    {
        day = new Date().toISOString().slice(0, 10),
        wait = pause,
        fields = FIELDS.map((field) => field.slug) as Array<string>,
    } = {}
): Promise<Totals> {
    const totals: Totals = {saved: 0, empty: 0, failed: 0, notSaved: 0}
    const people = await readPeople(keys.attio, ids, send)
    await Promise.all(
        people.map(async (person) => {
            const run = (request: Parameters<typeof runCheck>[1]) =>
                checkWithRetry(keys.prooftell, request, send, wait)
            const [phone, email] = await Promise.all([
                choice.phone && person.phone ? run({check: "phone", phone: person.phone}) : null,
                choice.email && person.email ? run({check: "email", email: person.email}) : null,
            ])
            if (!phone && !email) {
                totals.empty++
                return
            }
            const stop = [phone, email].find((r): r is Failure => !!r && !r.ok && stopsTheRun(r))
            if (stop) totals.stopped = stop.message
            const answers = [phone, email].map((r) => (r?.ok ? r.answer : undefined))
            if (!answers[0] && !answers[1]) {
                totals.failed++
                return
            }
            const kept = Object.entries(values(answers[0], answers[1], day)).filter(([slug]) =>
                fields.includes(slug)
            )
            try {
                await attio(keys.attio, send, "PATCH", `/v2/objects/people/records/${person.id}`, {
                    data: {values: Object.fromEntries(kept)},
                })
                totals.saved++
            } catch {
                totals.notSaved++
            }
        })
    )
    if (totals.notSaved > 0 && totals.saved === 0) totals.stopped ??= "Nothing more was checked."
    return totals
}
