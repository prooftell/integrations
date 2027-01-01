// The app's server code, bundled as Attio bundles it and run against ProofTell's real API (staging, a sandbox key:
// PROOFTELL_KEY, free) or fakes. Attio itself is always a fake here: its side is proven in a workspace.
import assert from "node:assert/strict"
import {test} from "node:test"

import {build} from "esbuild"

async function load(entry) {
    const {outputFiles} = await build({
        entryPoints: [entry],
        bundle: true,
        write: false,
        format: "esm",
        external: ["attio/*"],
    })
    return import(
        `data:text/javascript;base64,${Buffer.from(outputFiles[0].text).toString("base64")}`
    )
}

const api = await load("src/lib/prooftell.ts")
const people = await load("src/lib/people.ts")
const {stepError} = await load("src/lib/step-error.ts")
const {summary} = await load("src/lib/words.ts")

const answer = (status, data) => new Response(JSON.stringify(data), {status})
const noWait = async () => {}

/** Attio with these people, and ProofTell answering `check(path, body)`. Keeps every request. */
function fakes(records, check, {patch = 200} = {}) {
    const calls = []
    const send = async (url, init) => {
        const {pathname} = new URL(url)
        const body = init.body ? JSON.parse(init.body) : undefined
        calls.push({method: init.method, pathname, body, headers: init.headers})
        if (pathname.endsWith("/records/query")) {
            const ids = body.filter.record_id.$in
            return answer(200, {data: records.filter((r) => ids.includes(r.id.record_id))})
        }
        if (init.method === "PATCH") return answer(patch, {data: {}})
        return check(pathname, body)
    }
    return {calls, send}
}

const person = (id, phone, email) => ({
    id: {record_id: id},
    values: {
        phone_numbers: phone ? [{phone_number: phone}, {phone_number: "+33199000000"}] : [],
        email_addresses: email ? [{email_address: email}] : [],
    },
})
const keys = {prooftell: "pt_test_x", attio: "attio-token"}
const both = {phone: true, email: true}

test("the body holds what was filled in, and an email check fits Attio's 30 seconds", () => {
    assert.deepEqual(api.body({check: "phone", phone: " +447700900123 ", level: undefined}), {
        phone: "+447700900123",
    })
    assert.deepEqual(api.body({check: "assess", ip: "203.0.113.1", email: "", country: "gb"}), {
        ip: "203.0.113.1",
        country: "GB",
    })
    const {timeout} = api.body({check: "email", email: "jane@example.com"})
    assert.ok(timeout >= 1000 && timeout < 30_000)
})

test("a refusal keeps the API's message; only an unrun check is retryable", async () => {
    const refused = (status, code) =>
        api.runCheck("k", {check: "ip", ip: "x"}, async () =>
            answer(status, {error: {code, message: "Why."}})
        )
    assert.deepEqual(await refused(402, "insufficient_balance"), {
        ok: false,
        status: 402,
        code: "insufficient_balance",
        message: "Why.",
    })
    assert.equal(stepError(await refused(402, "insufficient_balance")).id, "insufficient_balance")
    assert.equal(stepError(await refused(400, "invalid_ip")).id, "value_refused")
    assert.equal(stepError(await refused(429, "rate_limited")).retryable, true)
    assert.equal(
        stepError(await refused(500, "internal")).retryable,
        false,
        "it may have been charged"
    )
    const lost = await api.runCheck("k", {check: "ip", ip: "x"}, async () => {
        throw new Error("socket")
    })
    assert.equal(stepError(lost).retryable, false, "a lost answer may have been charged")
})

test("a phone level that did not answer says why; one that did says nothing", () => {
    const missing = (level, line) =>
        api.phoneFields({valid: true, level, signals: {line_type: {status: "ok"}, [level]: line}})
            .level_missing
    assert.equal(
        missing("current_carrier", {status: "unavailable", reason: "not_offered"}),
        "not_offered"
    )
    assert.equal(missing("line_status", {status: "unavailable"}), "unavailable")
    assert.equal(missing("current_carrier", {status: "ok"}), undefined)
    assert.equal(api.phoneFields({valid: false}).level_missing, undefined)
})

test("each person's first number and address are checked and saved; one with neither is left alone", async () => {
    const {calls, send} = fakes(
        [
            person("a", "+447700900123", "jane@example.com"),
            person("b"),
            person("c", null, "no@example.com"),
        ],
        (path) =>
            path === "/v1/phone"
                ? answer(200, {valid: true, line_type: "mobile", country_code: "GB"})
                : answer(200, {
                      result: "hardbounce",
                      verdict: "undeliverable",
                      reason: "mailbox_not_found",
                  })
    )
    const totals = await people.checkPeople(keys, ["a", "b", "c"], both, send, {
        day: "2026-12-23",
        wait: noWait,
    })
    assert.deepEqual(totals, {saved: 2, empty: 1, failed: 0, notSaved: 0})
    assert.equal(calls.filter((c) => c.pathname.startsWith("/v1/")).length, 3)
    assert.equal(calls.find((c) => c.pathname === "/v1/phone").body.phone, "+447700900123")
    const saved = Object.fromEntries(
        calls
            .filter((c) => c.method === "PATCH")
            .map((c) => [c.pathname.split("/").pop(), c.body.data.values])
    )
    assert.deepEqual(saved.a, {
        prooftell_phone_valid: "Yes",
        prooftell_phone_line_type: "mobile",
        prooftell_phone_country: "GB",
        prooftell_email_verdict: "undeliverable",
        prooftell_email_reason: "mailbox_not_found",
        prooftell_checked_on: "2026-12-23",
    })
    assert.ok(!("prooftell_phone_valid" in saved.c), "a check not run touches none of its fields")
    for (const call of calls) {
        const sent = call.headers.Authorization
        assert.equal(
            sent,
            call.pathname.startsWith("/v1/") ? "Bearer pt_test_x" : "Bearer attio-token"
        )
    }
})

test("a field the new answer lacks is emptied", () => {
    const now = people.values({valid: false, reason: "too_short"}, undefined, "2026-12-23")
    assert.deepEqual(now.prooftell_phone_line_type, [])
    assert.equal(now.prooftell_phone_valid, "No")
})

test("an empty balance stops the run, and what was already answered is saved", async () => {
    const {send} = fakes([person("a", "+447700900123", "jane@example.com")], (path) =>
        path === "/v1/phone"
            ? answer(200, {valid: true})
            : answer(402, {
                  error: {code: "insufficient_balance", message: "The balance is too low."},
              })
    )
    const totals = await people.checkPeople(keys, ["a"], both, send, {wait: noWait})
    assert.equal(totals.stopped, "The balance is too low.")
    assert.equal(totals.saved, 1)
})

test("a check refused for its pace is sent again; a failed one is not", async () => {
    let tries = 0
    const paced = fakes([person("a", "+447700900123")], () =>
        ++tries < 3 ? answer(429, {error: {code: "rate_limited"}}) : answer(200, {valid: true})
    )
    assert.equal((await people.checkPeople(keys, ["a"], both, paced.send, {wait: noWait})).saved, 1)
    tries = 0
    const broken = fakes([person("a", "+447700900123")], () => {
        tries++
        return answer(500, {error: {code: "internal"}})
    })
    assert.equal(
        (await people.checkPeople(keys, ["a"], both, broken.send, {wait: noWait})).failed,
        1
    )
    assert.equal(tries, 1)
    tries = 0
    const away = fakes([person("a", null, "jane@example.com")], () => {
        tries++
        return answer(503, {error: {code: "unavailable"}})
    })
    await people.checkPeople(keys, ["a"], both, away.send, {wait: noWait})
    assert.equal(tries, 1, "a second long wait would outlast Attio's 30 seconds")
})

test("results Attio does not take are counted, not lost in silence", async () => {
    const {send} = fakes([person("a", "+447700900123")], () => answer(200, {valid: true}), {
        patch: 500,
    })
    const totals = await people.checkPeople(keys, ["a"], both, send, {wait: noWait})
    assert.deepEqual([totals.saved, totals.notSaved], [0, 1])
    assert.ok(totals.stopped, "no more checks are charged when Attio saves nothing")
})

test("an archived field is left out of the save, and a check with no field left is not run", async () => {
    const {calls, send} = fakes([person("a", "+447700900123")], () =>
        answer(200, {valid: true, line_type: "mobile", country_code: "GB"})
    )
    const fields = await people.prepareFields("t", async (url, init) => {
        assert.equal(init.method, "GET", "an archived field is not added again")
        return answer(200, {
            data: people.FIELDS.map(({slug}) => ({
                api_slug: slug,
                is_archived: slug === "prooftell_phone_country" || slug.includes("_email_"),
            })),
        })
    })
    assert.deepEqual(people.savable(both, fields), {phone: true, email: false})
    assert.deepEqual(people.savable(both, []), {phone: false, email: false})
    const totals = await people.checkPeople(keys, ["a"], both, send, {
        day: "2026-12-24",
        wait: noWait,
        fields,
    })
    assert.equal(totals.saved, 1)
    assert.deepEqual(calls.find((c) => c.method === "PATCH").body.data.values, {
        prooftell_phone_valid: "Yes",
        prooftell_phone_line_type: "mobile",
        prooftell_checked_on: "2026-12-24",
    })
})

test("the last toast never says a person was not checked when the group may have been charged", () => {
    const totals = {saved: 10, empty: 1, failed: 0, notSaved: 0}
    assert.equal(summary(totals, 0), "Results saved on 10 people. 1 person had nothing to check.")
    assert.match(summary(totals, 10, "group"), /10 people left\..*may have run and been charged/)
    assert.match(summary(totals, 10, "fields"), /Nothing was checked/)
    assert.match(summary(totals, 10, "archived"), /Nothing was checked.*archived/)
    assert.match(
        summary(totals, 0, undefined, {phone: false, email: true}),
        /Email addresses were not checked/
    )
    assert.match(
        summary({...totals, stopped: "The balance is too low."}, 5),
        /5 people left\. The balance/
    )
})

test("only the missing fields are added to people", async () => {
    const made = []
    await people.prepareFields("t", async (url, init) => {
        if (init.method === "GET") {
            return answer(200, {data: [{api_slug: "name"}, {api_slug: "prooftell_phone_valid"}]})
        }
        made.push(JSON.parse(init.body).data)
        return answer(200, {data: {}})
    })
    assert.deepEqual(
        made.map((field) => field.api_slug),
        people.FIELDS.map((field) => field.slug).filter((slug) => slug !== "prooftell_phone_valid")
    )
})

const key = process.env.PROOFTELL_KEY
const base = process.env.PROOFTELL_API_BASE ?? "https://api.prooftell.dev"
test(
    "the four checks against the real API, in its sandbox",
    {skip: !key && "no PROOFTELL_KEY"},
    async () => {
        assert.ok(api.isSandbox(key), "a sandbox key only: a live one is charged")
        const run = async (request, fields) => {
            const result = await api.runCheck(key, request, fetch, base)
            assert.ok(result.ok, JSON.stringify(result))
            return fields(result.answer)
        }
        const phone = await run({check: "phone", phone: "+447700900123"}, api.phoneFields)
        assert.deepEqual(
            [phone.valid, phone.e164, phone.country_code, phone.line_type],
            [true, "+447700900123", "GB", "mobile"]
        )
        const status = await run(
            {check: "phone", phone: "+447700900123", level: "line_status"},
            api.phoneFields
        )
        assert.equal(status.reachable, true)
        assert.equal(typeof status.current_carrier, "string")
        const email = await run(
            {check: "email", email: "undeliverable@sandbox.prooftell.com"},
            api.emailFields
        )
        assert.deepEqual([email.verdict, email.deliverable], ["undeliverable", false])
        const ip = await run({check: "ip", ip: "203.0.113.66"}, api.ipFields)
        assert.equal(ip.is_tor, true)
        const risk = await run(
            {check: "assess", email: "disposable@sandbox.prooftell.com", ip: "203.0.113.66"},
            api.assessFields
        )
        assert.ok(
            risk.score > 0 && risk.reasons.split(",").includes("email_disposable"),
            JSON.stringify(risk)
        )
        const refused = await api.runCheck(key, {check: "ip", ip: "not an ip"}, fetch, base)
        assert.deepEqual([refused.ok, refused.status, refused.code], [false, 400, "invalid_ip"])
    }
)
