import {Workflows} from "attio/client"
import {STEP_ERRORS} from "../../../lib/step-error"
import block from "./block"

export default Workflows.defineConfigurator(block, (workflowBlock) => {
    const {EmailAddressInput, Outcome, ErrorOutcome} = Workflows.useConfigurator(workflowBlock)
    return (
        <>
            <EmailAddressInput name="email" label="Email address" />
            <Outcome
                id="checked"
                schema={{
                    result: Workflows.OutcomeSchema.string().title("Result"),
                    deliverable: Workflows.OutcomeSchema.boolean().title("Deliverable"),
                    verdict: Workflows.OutcomeSchema.string().title("Verdict"),
                    reason: Workflows.OutcomeSchema.string().title("Reason"),
                    did_you_mean: Workflows.OutcomeSchema.string().title("Did you mean"),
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
