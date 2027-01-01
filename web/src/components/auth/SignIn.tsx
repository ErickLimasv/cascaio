import { FieldGroup } from "@/components/ui/field"
import { useSignIn } from "@/hooks/useSignIn"
import PasswordField from "@/components/auth/PasswordField"
import SubmitButton from "@/components/auth/SubmitButton"
import EmailField from "@/components/auth/EmailField"
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import AuthFormWrap from "./AuthFormWrap"
import { signInSchema, type SignInSchema } from "@/lib/schemas/signInSchema"

function SignIn() {
    const { mutate, isPending } = useSignIn();

    const { register, handleSubmit, formState: { errors } } = useForm<SignInSchema>({
        resolver: zodResolver(signInSchema)
    })

    function submitHandler(data: SignInSchema) {
        mutate(data)
    }

    return (
        <AuthFormWrap handleSubmit={handleSubmit(submitHandler)}>
            <FieldGroup className="gap-5">
                <EmailField register={register("email")} formError={errors.email?.message} />
                <PasswordField register={register("password")} formError={errors.password?.message} />

                <SubmitButton text="Login" isPending={isPending} />
            </FieldGroup>
        </AuthFormWrap >
    )
}

export default SignIn