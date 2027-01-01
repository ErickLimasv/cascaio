import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import PasswordField from "@/components/auth/PasswordField"
import { useSignUp } from "@/hooks/useSignUp"
import AuthFormWrap from "@/components/auth/AuthFormWrap"
import SubmitButton from "@/components/auth/SubmitButton"
import EmailField from "@/components/auth/EmailField"
import { signUpSchema, type SignUpSchema } from "@/lib/schemas/signUpSchema"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"

function SignUp() {
    const { mutate, isPending } = useSignUp();

    const { register, handleSubmit, formState: { errors } } = useForm<SignUpSchema>({
        resolver: zodResolver(signUpSchema)
    })

    function submitHandler({ name, email, password }: SignUpSchema) {
        mutate({ name, email, password })
    }

    return (
        <AuthFormWrap handleSubmit={handleSubmit(submitHandler)}>
            <FieldGroup className="gap-5">
                <Field>
                    <FieldLabel htmlFor="name">Nome <span className="text-destructive">*</span></FieldLabel>
                    <Input
                        {...register("name")}
                        id="name"
                        type="text"
                        placeholder="Digite o seu nome"
                        aria-invalid={!!errors.name?.message}
                        required
                        autoComplete="off"
                    />
                    {errors.name?.message && <FieldError>{errors.name?.message}</FieldError>}
                </Field>

                <EmailField register={register("email")} formError={errors.email?.message} />

                <PasswordField register={register("password")} formError={errors.password?.message} newPassword />
                <PasswordField register={register("confirmPassword")} formError={errors.confirmPassword?.message} newPassword />

                <SubmitButton text="Cadastrar-se" isPending={isPending} />
            </FieldGroup>
        </AuthFormWrap>
    )
}

export default SignUp
