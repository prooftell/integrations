import {getWorkspaceConnection, Workflows} from "attio/server"
import {emailFields, runCheck} from "../../../lib/prooftell"
import {stepError} from "../../../lib/step-error"
import block from "./block"

export default Workflows.defineWorkflowBlockExecute(block, async ({config}) => {
    const result = await runCheck(
        getWorkspaceConnection().value,
        {check: "email", email: config.email.normalized},
        fetch
    )
    if (!result.ok) return stepError(result)
    return {type: "outcome", id: "checked", data: emailFields(result.answer)}
})
