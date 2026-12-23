import {Workflows} from "attio"

export default Workflows.defineWorkflowBlock({
    type: "step",
    id: "look-up-phone-number",
    title: "Look up a phone number",
    description:
        "Checks a phone number with ProofTell: valid or not, its line type and country, and by level its current carrier, whether it is on the network, or a fraud score. Charged per check from your ProofTell balance; the sandbox is free.",
    configSchema: Workflows.ConfigSchema.struct({
        phone: Workflows.ConfigSchema.phoneNumber(),
        level: Workflows.ConfigSchema.stringEnum([
            "basic",
            "line_type",
            "current_carrier",
            "line_status",
            "fraud_score",
        ]).optional(),
    }),
})
