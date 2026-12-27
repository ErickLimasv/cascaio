import { Field, FieldError, FieldLabel } from "../ui/field"
import { Input } from "../ui/input"

function EmailField({ register, formError }: { register: any, formError: string | undefined }) {
    return (
        <Field>
            <FieldLabel htmlFor="email">Email <span className="text-destructive">*</span></FieldLabel>
            <Input
                {...register}
                type="email"
                placeholder="Digite o seu email (Ex: exemplo@gmail.com)"
                aria-invalid={!!formError}
                required 
                autoComplete="off"
            />
            {formError && <FieldError>{formError}</FieldError>}
        </Field>
    )
}

export default EmailField