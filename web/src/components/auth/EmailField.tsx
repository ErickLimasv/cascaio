import type { UseFormRegisterReturn } from "react-hook-form"
import { Field, FieldError, FieldLabel } from "../ui/field"
import { Input } from "../ui/input"

function EmailField({ register, formError }: { register: UseFormRegisterReturn, formError: string | undefined }) {
    return (
        <Field>
            <FieldLabel htmlFor="email">Email <span className="text-destructive">*</span></FieldLabel>
            <Input
                {...register}
                id="email"
                type="email"
                placeholder="seu@email.com"
                aria-invalid={!!formError}
                required 
                autoComplete="email"
            />
            {formError && <FieldError>{formError}</FieldError>}
        </Field>
    )
}

export default EmailField
