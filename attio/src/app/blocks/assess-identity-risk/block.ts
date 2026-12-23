import {Workflows} from "attio"

export default Workflows.defineWorkflowBlock({
    type: "step",
    id: "assess-identity-risk",
    title: "Assess the risk of an identity",
    description:
        "Scores a phone number, an email address and an IP address together with ProofTell: a score from 0 to 100, a verdict (allow, review, deny) and its reasons. Charged per check from your ProofTell balance; the sandbox is free.",
    configSchema: Workflows.ConfigSchema.struct({
        phone: Workflows.ConfigSchema.phoneNumber().optional(),
        email: Workflows.ConfigSchema.emailAddress().optional(),
        ip: Workflows.ConfigSchema.string().optional(),
        reference: Workflows.ConfigSchema.string().optional(),
    }),
})
