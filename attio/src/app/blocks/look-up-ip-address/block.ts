import {Workflows} from "attio"

export default Workflows.defineWorkflowBlock({
    type: "step",
    id: "look-up-ip-address",
    title: "Look up an IP address",
    description:
        "Looks up an IP address with ProofTell: its country and city, its network, and whether it is Tor, a VPN or a data centre. Charged per check from your ProofTell balance; the sandbox is free.",
    configSchema: Workflows.ConfigSchema.struct({
        ip: Workflows.ConfigSchema.string(),
    }),
})
