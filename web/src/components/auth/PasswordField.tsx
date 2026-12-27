import { useState } from "react";
import { Field, FieldError, FieldLabel } from "../ui/field"
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "../ui/input-group"
import { TooltipTrigger, Tooltip, TooltipContent } from "../ui/tooltip"
import { EyeIcon, EyeOffIcon } from "lucide-react";

function PasswordField({ register, formError }: { register: any, formError: string | undefined }) {
    const [viewPassword, setViewPassword] = useState(false);
    
    return (
        <Field>
            <FieldLabel htmlFor="password">Senha <span className="text-destructive">*</span></FieldLabel>
            <InputGroup>
                <InputGroupInput
                    {...register}
                    type={!viewPassword ? "password" : "text"}
                    placeholder="Digite a sua senha"
                    aria-invalid={!!formError}
                    required
                    autoComplete="off"
                />
                <InputGroupAddon align="inline-end">
                    <Tooltip>
                        <TooltipTrigger render={
                            <InputGroupButton type="button" aria-label={!viewPassword ? "Mostrar senha" : "Ocultar senha"} onClick={() => setViewPassword(!viewPassword)}>
                                {!viewPassword ? <EyeOffIcon /> : <EyeIcon />}
                            </InputGroupButton>
                        } />
                        <TooltipContent>
                            {!viewPassword ? "Mostrar senha" : "Ocultar senha"}
                        </TooltipContent>
                    </Tooltip>
                </InputGroupAddon>
            </InputGroup>

            {formError && <FieldError>{formError}</FieldError>}
        </Field>
    )
}

export default PasswordField