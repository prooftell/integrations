import {getWorkspaceConnection, Workflows} from "attio/server"
import {assessFields, runCheck} from "../../../lib/prooftell"
import {stepError} from "../../../lib/step-error"
import block from "./block"

export default Workflows.defineWorkflowBlockExecute(block, async ({config}) => {
    const result = await runCheck(
        getWorkspaceConnection().value,
        {
            check: "assess",
            phone: config.phone?.normalized,
            email: config.email?.normalized,
            ip: config.ip,
            reference: config.reference,
        },
        fetch
    )
    if (!result.ok) return stepError(result)
    return {type: "outcome", id: "checked", data: assessFields(result.answer)}
})
