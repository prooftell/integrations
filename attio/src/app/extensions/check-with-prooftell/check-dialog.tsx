import {Banner, Forms, TextBlock, useForm} from "attio/client"
import type {Choice} from "../../../lib/people"
import {count, people} from "../../../lib/words"

export type Selection = {ids: Array<string>; phones: number; emails: number; sandbox: boolean}

const choiceSchema = {phone: Forms.boolean(), email: Forms.boolean()}

/** What will be checked and that it is charged, before anything runs. */
export function CheckDialog({
    selection,
    onConfirm,
}: {
    selection: Selection
    onConfirm: (choice: Choice) => void
}) {
    const {Form, Checkbox, SubmitButton, WithState} = useForm(choiceSchema, {
        phone: selection.phones > 0,
        email: selection.emails > 0,
    })
    return (
        <Form onSubmit={onConfirm}>
            <TextBlock>
                {`${people(selection.ids.length)} selected. The first phone number and the first email address of each are sent to ProofTell to be checked, and the results are saved on the person.`}
            </TextBlock>
            <Checkbox name="phone" label={`Phone numbers (${selection.phones})`} />
            <Checkbox name="email" label={`Email addresses (${selection.emails})`} />
            <Banner variant="neutral">
                {selection.sandbox
                    ? "This workspace is connected with a sandbox key: the checks are free and their results simulated."
                    : "Each check is charged from your ProofTell balance."}
            </Banner>
            <WithState values>
                {({values}) => (
                    <SubmitButton
                        label={`Check ${count((values.phone ? selection.phones : 0) + (values.email ? selection.emails : 0), "value")}`}
                    />
                )}
            </WithState>
        </Form>
    )
}
