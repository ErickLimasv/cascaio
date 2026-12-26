import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import PasswordField from "@/components/PasswordField"
import { useSignUp } from "@/hooks/UseSignUp"
import AuthFormWrap from "@/components/AuthFormWrap"
import getErrorMessage from "@/lib/getErrorMessage"
import SubmitButton from "@/components/SubmitButton"
import EmailField from "@/components/EmailField"


function SignUp() {
    const { mutate, error, isPending } = useSignUp();

    const errorMessage = getErrorMessage(error);

    function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
        e.preventDefault();
        const data = new FormData(e.currentTarget)

        mutate({
            name: String(data.get("nome")),
            email: String(data.get("email")),
            password: String(data.get("senha"))
        })
    }

    return (
        <AuthFormWrap
            handleSubmit={handleSubmit}
            errorMessage={errorMessage}
        >
            <FieldGroup>
                <Field>
                    <FieldLabel htmlFor="nome">Nome <span className="text-destructive">*</span></FieldLabel>
                    <Input name="nome" id="nome" type="text" placeholder="Digite o seu nome" required autoComplete="off" />
                </Field>

                <EmailField />
                <PasswordField />

                <SubmitButton isPending={isPending} />
            </FieldGroup>
        </AuthFormWrap>
    )
}

export default SignUp