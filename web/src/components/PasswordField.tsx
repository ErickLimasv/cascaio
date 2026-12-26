import { useState } from "react";
import { Field, FieldDescription, FieldLabel } from "./ui/field"
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "./ui/input-group"
import { TooltipTrigger, Tooltip, TooltipContent } from "./ui/tooltip"
import { EyeIcon, EyeOffIcon } from "lucide-react";

function PasswordField() {
    const [viewPassword, setViewPassword] = useState(false);

    return (
        <Field>
            <FieldLabel htmlFor="password">Senha <span className="text-destructive">*</span></FieldLabel>
            <InputGroup>
                <InputGroupInput name="senha" id="password" type={!viewPassword ? "password" : "text"} placeholder="Digite a sua senha" required autoComplete="off" />
                <InputGroupAddon align="inline-end">
                    <Tooltip>
                        <TooltipTrigger asChild>
                            <InputGroupButton type="button" aria-label={!viewPassword ? "Mostrar senha" : "Ocultar senha"} onClick={() => setViewPassword(!viewPassword)}>
                                {!viewPassword ? <EyeOffIcon /> : <EyeIcon />}
                            </InputGroupButton>
                        </TooltipTrigger>
                        <TooltipContent>
                            {!viewPassword ? "Mostrar senha" : "Ocultar senha"}
                        </TooltipContent>
                    </Tooltip>
                </InputGroupAddon>

            </InputGroup>
            <FieldDescription>A senha deve conter letras maiúsculas, minúsculas, números e caractere especial.</FieldDescription>
        </Field>
    )
}

export default PasswordField