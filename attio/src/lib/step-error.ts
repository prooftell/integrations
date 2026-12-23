// What a workflow step answers when a check did not run. Two errors have a path of their own for the workflow's author:
// the balance, and a value the API refused. Every other one is Attio's catch-all, with the API's message.
import {type Failure, isRetryable} from "./prooftell"

export const STEP_ERRORS = {
    insufficient_balance: "Balance too low",
    value_refused: "Value refused",
} as const

export function stepError(failure: Failure) {
    const error = {type: "error", errorMessage: failure.message} as const
    if (failure.code === "insufficient_balance") return {...error, id: failure.code, data: null}
    if (failure.status === 400) return {...error, id: "value_refused", data: null}
    return {...error, retryable: isRetryable(failure)}
}
