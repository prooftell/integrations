import {Workflows} from "attio/client"
import {STEP_ERRORS} from "../../../lib/step-error"
import block from "./block"

export default Workflows.defineConfigurator(block, (workflowBlock) => {
    const {PhoneNumberInput, EmailAddressInput, TextInput, Outcome, ErrorOutcome} =
        Workflows.useConfigurator(workflowBlock)
    return (
        <>
            <PhoneNumberInput
                name="phone"
                label="Phone number"
                help="Give at least one of the phone number, the email address and the IP address."
            />
            <EmailAddressInput name="email" label="Email address" />
            <TextInput name="ip" label="IP address" />
            <TextInput
                name="reference"
                label="Reference"
                help="Your own id for this assessment, shown in the ProofTell dashboard."
            />
            <Outcome
                id="checked"
                schema={{
                    score: Workflows.OutcomeSchema.number().title("Score"),
                    verdict: Workflows.OutcomeSchema.string().title("Verdict"),
                    reasons: Workflows.OutcomeSchema.string().title("Reasons"),
                    assessment_id: Workflows.OutcomeSchema.string().title("Assessment id"),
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
