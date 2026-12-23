import {getWorkspaceConnection, Workflows} from "attio/server"
import {phoneFields, runCheck} from "../../../lib/prooftell"
import {stepError} from "../../../lib/step-error"
import block from "./block"

export default Workflows.defineWorkflowBlockExecute(block, async ({config}) => {
    const result = await runCheck(
        getWorkspaceConnection().value,
        {check: "phone", phone: config.phone.normalized, level: config.level},
        fetch
    )
    if (!result.ok) return stepError(result)
    return {type: "outcome", id: "checked", data: phoneFields(result.answer)}
})
