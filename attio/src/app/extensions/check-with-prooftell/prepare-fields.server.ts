import {ATTIO_API_TOKEN} from "attio/server"
import {prepareFields} from "../../../lib/people"

/** Adds ProofTell's fields to people, the first time. */
export default async function prepare() {
    await prepareFields(ATTIO_API_TOKEN, fetch)
}
