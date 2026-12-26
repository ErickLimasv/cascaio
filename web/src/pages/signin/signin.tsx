import { FieldGroup } from "@/components/ui/field"
import { useSignIn } from "@/hooks/UseSignIn"
import PasswordField from "@/components/PasswordField"
import SubmitButton from "@/components/SubmitButton"
import getErrorMessage from "@/lib/getErrorMessage"
import AuthFormWrap from "@/components/AuthFormWrap"
import EmailField from "@/components/EmailField"

function SignIn() {
    const { mutate, error, isPending } = useSignIn();

    const errorMessage = getErrorMessage(error);

    function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
        e.preventDefault();
        const data = new FormData(e.currentTarget)

        mutate({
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
                <EmailField />
                <PasswordField />

                <SubmitButton isPending={isPending} />
            </FieldGroup>
        </AuthFormWrap >
    )
}

export default SignIn