// The run's words: counts, and what its last toast says.
import type {Totals} from "./people"

export const count = (n: number, one: string, many = `${one}s`) =>
    `${new Intl.NumberFormat("en-US").format(n)} ${n === 1 ? one : many}`

export const people = (n: number) => count(n, "person", "people")

/**
 * The end of a run: what was saved, then what was not, each only when there is some. `broken` is the part that gave no
 * answer: the fields' creation, before any check, or a group, whose checks may have run and been charged.
 */
export function summary(totals: Totals, left: number, broken?: "fields" | "group") {
    if (broken === "fields") return "ProofTell's fields could not be added to people. Nothing was checked."
    return [
        `Results saved on ${people(totals.saved)}.`,
        totals.empty > 0 && `${people(totals.empty)} had nothing to check.`,
        totals.failed > 0 && `${people(totals.failed)} could not be checked.`,
        totals.notSaved > 0 &&
            `${people(totals.notSaved)} checked, but Attio did not save the results.`,
        left > 0 && `${people(left)} left.`,
        broken === "group" &&
            "Attio stopped answering during the last group: some of its checks may have run and been charged.",
        totals.stopped,
    ]
        .filter(Boolean)
        .join(" ")
}
