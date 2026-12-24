import {ATTIO_API_TOKEN} from "attio/server"
import {prepareFields} from "../../../lib/people"

/** Adds ProofTell's fields to people, the first time, and returns the ones a result can be saved in. */
export default async function prepare() {
    return prepareFields(ATTIO_API_TOKEN, fetch)
}
