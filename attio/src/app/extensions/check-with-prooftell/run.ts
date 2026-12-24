// The run itself: the fields once, then the people in small groups, with a progress toast. It stops at the first
// refusal that the next check would meet too (the balance, the key), and its last toast says what was saved.
import {showToast} from "attio/client"
import {type Choice, savable, type Totals} from "../../../lib/people"
import {type Broken, people, summary} from "../../../lib/words"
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
    let broken: Broken | undefined = "fields"
    let checks = choice
    try {
        const fields = await prepareFields()
        checks = savable(choice, fields)
        const some = checks.phone || checks.email
        broken = some ? "group" : "archived"
        while (some && done < ids.length && !totals.stopped) {
            const group = ids.slice(done, done + GROUP)
            const answer = await checkPeople(group, checks, fields)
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
        if (some) broken = undefined
    } catch {
        // `broken` says which part did not answer.
    }
    await toast.hideToast()
    const skipped = {phone: choice.phone && !checks.phone, email: choice.email && !checks.email}
    const complete =
        !broken &&
        !totals.stopped &&
        totals.failed + totals.notSaved === 0 &&
        !skipped.phone &&
        !skipped.email
    await showToast({
        variant: complete ? "success" : "warning",
        title: broken || totals.stopped ? "The check stopped" : "Check finished",
        text: summary(totals, ids.length - done, broken, skipped),
        durationMs: 15_000,
    })
}
