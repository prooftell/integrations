// The run's words: counts, and what its last toast says.
import type {Choice, Totals} from "./people"

export const count = (n: number, one: string, many = `${one}s`) =>
    `${new Intl.NumberFormat("en-US").format(n)} ${n === 1 ? one : many}`

export const people = (n: number) => count(n, "person", "people")

/**
 * The part that stopped a run: the fields' creation or their being archived, before any check, or a group, whose
 * checks may have run and been charged.
 */
export type Broken = "fields" | "archived" | "group"

/**
 * The end of a run: what was saved, then what was not, each only when there is some. `skipped` holds the chosen checks
 * left out because their fields are archived.
 */
export function summary(totals: Totals, left: number, broken?: Broken, skipped?: Choice) {
    if (broken === "fields") return "ProofTell's fields could not be added to people. Nothing was checked."
    if (broken === "archived")
        return "Nothing was checked: ProofTell's fields for these results are archived. Restore them in Attio's settings, under Objects, People."
    return [
        `Results saved on ${people(totals.saved)}.`,
        totals.empty > 0 && `${people(totals.empty)} had nothing to check.`,
        totals.failed > 0 && `${people(totals.failed)} could not be checked.`,
        totals.notSaved > 0 &&
            `${people(totals.notSaved)} checked, but Attio did not save the results.`,
        skipped?.phone && "Phone numbers were not checked: their fields are archived.",
        skipped?.email && "Email addresses were not checked: their fields are archived.",
        left > 0 && `${people(left)} left.`,
        broken === "group" &&
            "Attio stopped answering during the last group: some of its checks may have run and been charged.",
        totals.stopped,
    ]
        .filter(Boolean)
        .join(" ")
}
