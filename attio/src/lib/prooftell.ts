// ProofTell's public API as the app's server code calls it: one request per check, and its answer flattened into the
// fields a workflow step returns or a person's record keeps. The fields are the ones of every ProofTell connector.
// Nothing here logs an input or the key.

const BASE_URL = "https://api.prooftell.com"

/** Attio ends a server function after 30 seconds, so an email check is given less than that at the mail server. */
export const EMAIL_TIMEOUT_MS = 20_000

export type Fetch = (url: string, init: RequestInit) => Promise<Response>
export type Json = {[key: string]: unknown}

export type Failure = {ok: false; status: number; code: string; message: string}
export type Result = {ok: true; answer: Json} | Failure

export type CheckRequest =
    | {check: "phone"; phone: string; country?: string; level?: string}
    | {check: "email"; email: string}
    | {check: "ip"; ip: string}
    | {
          check: "assess"
          phone?: string
          email?: string
          ip?: string
          country?: string
          reference?: string
      }

/** A sandbox key answers with simulated results, free. */
export const isSandbox = (key: string) => key.trim().startsWith("pt_test_")

function text(value: unknown): string | undefined {
    return typeof value === "string" && value !== "" ? value : undefined
}

function bool(value: unknown): boolean | undefined {
    return typeof value === "boolean" ? value : undefined
}

function number(value: unknown): number | undefined {
    return typeof value === "number" ? value : undefined
}

function part(answer: Json, name: string): Json {
    const value = answer[name]
    return value !== null && typeof value === "object" ? (value as Json) : {}
}

/** The request's body: what was filled in, trimmed, and nothing else. */
export function body(request: CheckRequest): Json {
    const {check, ...fields} = request
    const out: Json = {}
    for (const [name, value] of Object.entries(fields)) {
        const trimmed = typeof value === "string" ? value.trim() : ""
        if (trimmed !== "") out[name] = name === "country" ? trimmed.toUpperCase() : trimmed
    }
    if (check === "email") out.timeout = EMAIL_TIMEOUT_MS
    return out
}

/** Runs one check. A refusal comes back as a `Failure` with the API's own code and message, never as an exception. */
export async function runCheck(
    key: string,
    request: CheckRequest,
    send: Fetch,
    base = BASE_URL
): Promise<Result> {
    let response: Response
    try {
        response = await send(`${base}/v1/${request.check}`, {
            method: "POST",
            headers: {
                Authorization: `Bearer ${key.trim()}`,
                "Content-Type": "application/json",
                Accept: "application/json",
            },
            body: JSON.stringify(body(request)),
        })
    } catch {
        return {ok: false, status: 0, code: "network", message: "ProofTell could not be reached."}
    }
    let answer: Json | undefined
    try {
        answer = (await response.json()) as Json
    } catch {
        answer = undefined
    }
    if (response.ok && answer) return {ok: true, answer}
    const error = answer ? part(answer, "error") : {}
    return {
        ok: false,
        status: response.status,
        code: text(error.code) ?? "unexpected",
        message: text(error.message) ?? `ProofTell answered ${response.status}.`,
    }
}

/**
 * Whether sending the same check again is safe: only when the API refused it before running it. After anything else,
 * a lost answer included, the check may have been charged.
 */
export const isRetryable = (failure: Failure) => failure.status === 429 || failure.status === 503

/** Whether the next check would be refused too: the key, the balance or the organization, not the value checked. */
export const stopsTheRun = (failure: Failure) => [401, 402, 403].includes(failure.status)

export function phoneFields(answer: Json) {
    const asked = part(part(answer, "signals"), text(answer.level) ?? "")
    const carrier = part(answer, "current_carrier")
    const fraud = part(answer, "fraud_score")
    return {
        valid: bool(answer.valid),
        e164: answer.valid === true ? text(answer.phone) : undefined,
        line_type: text(answer.line_type),
        country_code: text(answer.country_code),
        original_carrier: text(answer.original_carrier),
        reason: text(answer.reason),
        current_carrier: text(carrier.carrier),
        ported: bool(carrier.ported),
        reachable: bool(part(answer, "line_status").reachable),
        fraud_score: number(fraud.score),
        risk_level: text(fraud.risk_level),
        level_missing:
            asked.status === "unavailable" ? (text(asked.reason) ?? "unavailable") : undefined,
        cost: text(answer.cost),
    }
}

export function emailFields(answer: Json) {
    return {
        result: text(answer.result),
        deliverable: bool(answer.deliverable),
        verdict: text(answer.verdict),
        reason: text(answer.reason),
        did_you_mean: text(answer.did_you_mean),
        cost: text(answer.cost),
    }
}

export function ipFields(answer: Json) {
    return {
        country_code: text(answer.country_code),
        city: text(answer.city),
        asn: number(answer.asn),
        as_org: text(answer.as_org),
        is_tor: bool(answer.is_tor),
        is_vpn: bool(answer.is_vpn),
        is_datacenter: bool(answer.is_datacenter),
        is_anonymous: bool(answer.is_anonymous),
        cost: text(answer.cost),
    }
}

export function assessFields(answer: Json) {
    const reasons = Array.isArray(answer.reasons) ? (answer.reasons as Array<Json>) : []
    return {
        score: number(answer.score),
        verdict: text(answer.verdict),
        reasons: reasons
            .map((reason) => text(reason.code))
            .filter((code) => code !== undefined)
            .join(","),
        assessment_id: text(answer.id),
        cost: text(answer.cost),
    }
}
