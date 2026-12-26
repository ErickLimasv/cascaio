import { Field, FieldLabel } from "./ui/field"
import { Input } from "./ui/input"

function EmailField() {
    return (
        <Field>
            <FieldLabel htmlFor="email">Email <span className="text-destructive">*</span></FieldLabel>
            <Input name="email" id="email" type="email" placeholder="Digite o seu email (Ex: exemplo@gmail.com)" required autoComplete="off" />
        </Field>
    )
}

export default EmailField