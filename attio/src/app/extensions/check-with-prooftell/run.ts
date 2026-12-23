// The run itself: the fields once, then the people in small groups, with a progress toast. It stops at the first
// refusal that the next check would meet too (the balance, the key), and its last toast says what was saved.
import {showToast} from "attio/client"
import type {Choice, Totals} from "../../../lib/people"
import {people, summary} from "../../../lib/words"
import checkPeople from "./check-people.server"
import prepareFields from "./prepare-fields.server"

/** A group's checks and saves must fit in Attio's 30 seconds, and in the API's 20 requests a second. */
const GROUP = 10

export async function run(ids: Array<string>, choice: Choice) {
    const toast = await showToast({
        variant: "neutral",
        title: "Checking with ProofTell",
        text: `0 of ${people(ids.length)}`,
        progress: 0,
        dismissable: false,
        durationMs: 24 * 60 * 60 * 1000,
    })
    const totals: Totals = {saved: 0, empty: 0, failed: 0, notSaved: 0}
    let done = 0
    let broken: "fields" | "group" | undefined = "fields"
    try {
        await prepareFields()
        broken = "group"
        while (done < ids.length && !totals.stopped) {
            const group = ids.slice(done, done + GROUP)
            const answer = await checkPeople(group, choice)
            totals.saved += answer.saved
            totals.empty += answer.empty
            totals.failed += answer.failed
            totals.notSaved += answer.notSaved
            totals.stopped = answer.stopped
            done += group.length
            await toast.updateToast({
                text: `${done} of ${people(ids.length)}`,
                progress: Math.round((done / ids.length) * 100),
            })
        }
        broken = undefined
    } catch {
        // `broken` says which part did not answer.
    }
    await toast.hideToast()
    const complete = !broken && !totals.stopped && totals.failed + totals.notSaved === 0
    await showToast({
        variant: complete ? "success" : "warning",
        title: broken || totals.stopped ? "The check stopped" : "Check finished",
        text: summary(totals, ids.length - done, broken),
        durationMs: 15_000,
    })
}
