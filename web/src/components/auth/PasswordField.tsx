import { useState } from "react";
import { Field, FieldError, FieldLabel } from "../ui/field"
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "../ui/input-group"
import { TooltipTrigger, Tooltip, TooltipContent } from "../ui/tooltip"
import { EyeIcon, EyeOffIcon } from "lucide-react";

import type { UseFormRegisterReturn } from "react-hook-form";

type PasswordFieldProps = {
    register: UseFormRegisterReturn;
    formError?: string;
    newPassword?: boolean;
};

function PasswordField({ register, formError, newPassword }: PasswordFieldProps) {
    const [viewPassword, setViewPassword] = useState(false);
    const confirm = register.name === "confirmPassword";
    const action = viewPassword ? "Ocultar" : "Mostrar";
    const buttonLabel = confirm ? `${action} confirmação de senha` : `${action} senha`;
    
    return (
        <Field>
            <FieldLabel htmlFor={register.name}>{confirm ? "Confirmar senha" : "Senha"} <span className="text-destructive">*</span></FieldLabel>
            <InputGroup>
                <InputGroupInput
                    {...register}
                    id={register.name}
                    type={!viewPassword ? "password" : "text"}
                    placeholder={confirm ? "Digite a senha novamente" : "Digite a sua senha"}
                    aria-invalid={!!formError}
                    required
                    autoComplete={newPassword ? "new-password" : "current-password"}
                />
                <InputGroupAddon align="inline-end">
                    <Tooltip>
                        <TooltipTrigger render={
                            <InputGroupButton type="button" aria-label={buttonLabel} onClick={() => setViewPassword(!viewPassword)}>
                                {!viewPassword ? <EyeOffIcon /> : <EyeIcon />}
                            </InputGroupButton>
                        } />
                        <TooltipContent>
                            {buttonLabel}
                        </TooltipContent>
                    </Tooltip>
                </InputGroupAddon>
            </InputGroup>

            {formError && <FieldError>{formError}</FieldError>}
        </Field>
    )
}

export default PasswordField
