import {getWorkspaceConnection, Workflows} from "attio/server"
import {ipFields, runCheck} from "../../../lib/prooftell"
import {stepError} from "../../../lib/step-error"
import block from "./block"

export default Workflows.defineWorkflowBlockExecute(block, async ({config}) => {
    const result = await runCheck(
        getWorkspaceConnection().value,
        {check: "ip", ip: config.ip},
        fetch
    )
    if (!result.ok) return stepError(result)
    return {type: "outcome", id: "checked", data: ipFields(result.answer)}
})
