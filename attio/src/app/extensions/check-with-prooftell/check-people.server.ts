import {ATTIO_API_TOKEN, getWorkspaceConnection} from "attio/server"
import {checkPeople, type Choice} from "../../../lib/people"

/** Checks a small group of people and saves the results on them. */
export default async function check(ids: Array<string>, choice: Choice) {
    const keys = {prooftell: getWorkspaceConnection().value, attio: ATTIO_API_TOKEN}
    return checkPeople(keys, ids, choice, fetch)
}
