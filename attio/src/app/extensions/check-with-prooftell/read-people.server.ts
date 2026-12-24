import {ATTIO_API_TOKEN, getWorkspaceConnection} from "attio/server"
import {readPeople} from "../../../lib/people"
import {isSandbox} from "../../../lib/prooftell"

/** The workspace's key, or undefined before one is added: Attio throws then. */
function workspaceKey() {
    try {
        return getWorkspaceConnection().value
    } catch {
        return undefined
    }
}

/** What the selection holds, for the dialog to say before anything is charged. At most 250 ids. */
export default async function readSelection(ids: Array<string>) {
    const key = workspaceKey()
    if (!key) return {connected: false, sandbox: false, ids: [], phones: 0, emails: 0}
    const people = await readPeople(ATTIO_API_TOKEN, ids, fetch)
    return {
        connected: true,
        sandbox: isSandbox(key),
        ids: people.map((person) => person.id),
        phones: people.filter((person) => person.phone).length,
        emails: people.filter((person) => person.email).length,
    }
}
