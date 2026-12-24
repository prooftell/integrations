import {Workflows} from "attio/client"
import {STEP_ERRORS} from "../../../lib/step-error"
import block from "./block"

export default Workflows.defineConfigurator(block, (workflowBlock) => {
    const {PhoneNumberInput, ComboboxInput, Outcome, ErrorOutcome} =
        Workflows.useConfigurator(workflowBlock)
    return (
        <>
            <PhoneNumberInput name="phone" label="Phone number" />
            <ComboboxInput
                name="level"
                label="Level"
                help="How deep the check goes: Line type when left empty. A level that is not available for the number, or not offered yet, answers with the line type."
                options={[
                    {value: "basic", label: "Basic"},
                    {value: "line_type", label: "Line type"},
                    {value: "current_carrier", label: "Current carrier"},
                    {value: "line_status", label: "Line status"},
                    {value: "fraud_score", label: "Fraud score"},
                ]}
            />
            <Outcome
                id="checked"
                schema={{
                    valid: Workflows.OutcomeSchema.boolean().title("Valid"),
                    e164: Workflows.OutcomeSchema.string().title("Number in E.164"),
                    line_type: Workflows.OutcomeSchema.string().title("Line type"),
                    country_code: Workflows.OutcomeSchema.string().title("Country code"),
                    original_carrier: Workflows.OutcomeSchema.string().title("Original carrier"),
                    reason: Workflows.OutcomeSchema.string().title("Why not valid"),
                    current_carrier: Workflows.OutcomeSchema.string().title("Current carrier"),
                    ported: Workflows.OutcomeSchema.boolean().title("Ported"),
                    reachable: Workflows.OutcomeSchema.boolean().title("Reachable"),
                    fraud_score: Workflows.OutcomeSchema.number().title("Fraud score"),
                    risk_level: Workflows.OutcomeSchema.string().title("Risk level"),
                    level_missing: Workflows.OutcomeSchema.string().title(
                        "Why the level is missing"
                    ),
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
