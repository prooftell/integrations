import {alert, Extensions, showDialog} from "attio/client"
import type {Choice} from "../../../lib/people"
import {people} from "../../../lib/words"
import {CheckDialog, type Selection} from "./check-dialog"
import readPeople from "./read-people.server"
import {run} from "./run"

/** Beyond this, a file of the ProofTell dashboard is the tool: a run here lasts as long as the page stays open. */
const MOST = 1000

export default Extensions.defineExtension({
    type: "bulk-record-action",
    id: "check-with-prooftell",
    label: "Check with ProofTell",
    objects: "people",
    onTrigger: async ({runRecordBatches}) => {
        const read = await runRecordBatches(
            {batchSize: 250, onStart: () => ({title: "Reading the selected people"})},
            ({recordIds}) => readPeople(recordIds)
        )
        if (!read.success) {
            await alert({
                title: "The people could not be read",
                text: "Nothing was checked. Try again in a moment.",
            })
            return
        }
        if (read.results.some((part) => !part.connected)) {
            await alert({
                title: "Add your ProofTell key first",
                text: "A workspace admin adds it in Settings → Apps & integrations → ProofTell. Nothing was checked.",
            })
            return
        }
        const selection: Selection = {
            ids: read.results.flatMap((part) => part.ids),
            phones: read.results.reduce((sum, part) => sum + part.phones, 0),
            emails: read.results.reduce((sum, part) => sum + part.emails, 0),
            sandbox: read.results.some((part) => part.sandbox),
        }
        if (selection.phones + selection.emails === 0) {
            await alert({
                title: "Nothing to check",
                text: "None of the selected people has a phone number or an email address.",
            })
            return
        }
        if (selection.ids.length > MOST) {
            await alert({
                title: `Select up to ${people(MOST)}`,
                text: "For more, export them from Attio and upload the file in the ProofTell dashboard.",
            })
            return
        }
        let choice: Choice | undefined
        await showDialog({
            title: "Check with ProofTell",
            Dialog: ({hideDialog}) => (
                <CheckDialog
                    selection={selection}
                    onConfirm={(chosen) => {
                        choice = chosen
                        hideDialog()
                    }}
                />
            ),
        })
        if (choice?.phone || choice?.email) await run(selection.ids, choice)
    },
})
