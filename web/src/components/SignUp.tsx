import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import PasswordField from "@/components/PasswordField"
import { useSignUp } from "@/hooks/UseSignUp"
import AuthFormWrap from "@/components/AuthFormWrap"
import SubmitButton from "@/components/SubmitButton"
import EmailField from "@/components/EmailField"
import { signUpSchema, type SignUpSchema } from "@/lib/signUpSchema"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"

function SignUp() {
    const { mutate, isPending } = useSignUp();

    const { register, handleSubmit, formState: { errors } } = useForm<SignUpSchema>({
        resolver: zodResolver(signUpSchema)
    })

    function submitHandler(data: SignUpSchema) {
        mutate(data)
    }

    return (
        <AuthFormWrap handleSubmit={handleSubmit(submitHandler)}>
            <FieldGroup>
                <Field>
                    <FieldLabel htmlFor="name">Nome <span className="text-destructive">*</span></FieldLabel>
                    <Input
                        {...register("name")}
                        type="text"
                        placeholder="Digite o seu nome"
                        aria-invalid={!!errors.name?.message}
                        required
                        autoComplete="off"
                    />
                    {errors.name?.message && <FieldError>{errors.name?.message}</FieldError>}
                </Field>

                <EmailField register={register("email")} formError={errors.email?.message} />
                <PasswordField register={register("password")} formError={errors.password?.message} />

                <SubmitButton isPending={isPending} />
            </FieldGroup>
        </AuthFormWrap>
    )
}

export default SignUp