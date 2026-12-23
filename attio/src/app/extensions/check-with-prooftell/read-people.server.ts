import {ATTIO_API_TOKEN, getWorkspaceConnection} from "attio/server"
import {readPeople} from "../../../lib/people"
import {isSandbox} from "../../../lib/prooftell"

/** What the selection holds, for the dialog to say before anything is charged. At most 250 ids. */
export default async function readSelection(ids: Array<string>) {
    const sandbox = isSandbox(getWorkspaceConnection().value)
    const people = await readPeople(ATTIO_API_TOKEN, ids, fetch)
    return {
        sandbox,
        ids: people.map((person) => person.id),
        phones: people.filter((person) => person.phone).length,
        emails: people.filter((person) => person.email).length,
    }
}
