import {Workflows} from "attio"

export default Workflows.defineWorkflowBlock({
    type: "step",
    id: "verify-email-address",
    title: "Verify an email address",
    description:
        "Verifies an email address with ProofTell: deliverable or not, disposable, catch-all, a misspelt domain. Charged per check from your ProofTell balance; the sandbox is free.",
    configSchema: Workflows.ConfigSchema.struct({
        email: Workflows.ConfigSchema.emailAddress(),
    }),
})
