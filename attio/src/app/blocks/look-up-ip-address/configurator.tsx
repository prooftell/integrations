import {Workflows} from "attio/client"
import {STEP_ERRORS} from "../../../lib/step-error"
import block from "./block"

export default Workflows.defineConfigurator(block, (workflowBlock) => {
    const {TextInput, Outcome, ErrorOutcome} = Workflows.useConfigurator(workflowBlock)
    return (
        <>
            <TextInput name="ip" label="IP address" help="An IPv4 or IPv6 address." />
            <Outcome
                id="checked"
                schema={{
                    country_code: Workflows.OutcomeSchema.string().title("Country code"),
                    city: Workflows.OutcomeSchema.string().title("City"),
                    asn: Workflows.OutcomeSchema.number().title("Network number (ASN)"),
                    as_org: Workflows.OutcomeSchema.string().title("Network"),
                    is_tor: Workflows.OutcomeSchema.boolean().title("Tor"),
                    is_vpn: Workflows.OutcomeSchema.boolean().title("VPN"),
                    is_datacenter: Workflows.OutcomeSchema.boolean().title("Data centre"),
                    is_anonymous: Workflows.OutcomeSchema.boolean().title("Anonymous"),
                    cost: Workflows.OutcomeSchema.string().title("Cost"),
                }}
            />
            <ErrorOutcome
                id="insufficient_balance"
                label={STEP_ERRORS.insufficient_balance}
                schema={null}
            />
            <ErrorOutcome id="value_refused" label={STEP_ERRORS.value_refused} schema={null} />
        </>
    )
})
