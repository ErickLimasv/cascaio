import { useState } from "react";
import { Field, FieldLabel } from "./ui/field"
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "./ui/input-group"
import { TooltipTrigger, Tooltip, TooltipContent } from "./ui/tooltip"
import { EyeIcon, EyeOffIcon, Info } from "lucide-react";
import { Marker, MarkerContent, MarkerIcon } from "./ui/marker";

function PasswordField() {
    const [viewPassword, setViewPassword] = useState(false);

    return (
        <Field>
            <FieldLabel htmlFor="password">Senha <span className="text-destructive">*</span></FieldLabel>
            <InputGroup>
                <InputGroupInput name="senha" id="password" type={!viewPassword ? "password" : "text"} placeholder="Digite a sua senha" required autoComplete="off" />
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

            <Marker className="mt-1 items-start justify-center">
                <MarkerIcon className="pt-1">
                    <Info />
                </MarkerIcon>
                <MarkerContent>A senha deve conter letras maiúsculas, minúsculas, números e caractere especial.</MarkerContent>
            </Marker>
        </Field>
    )
}

export default PasswordField