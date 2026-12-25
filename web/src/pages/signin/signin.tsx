import { Input } from '@/components/ui/input'
import './signin.css'
import {
    Field,
    FieldGroup,
    FieldLabel,
} from "@/components/ui/field"
import { Button } from '@/components/ui/button'
import { handleSubmit } from '@/hooks/signin'

function SignIn() {
    return (
        <div className="flex min-h-screen items-center justify-center p-4">
            <div className="w-full max-w-sm">
                <form onSubmit={handleSubmit} noValidate>
                    <FieldGroup>
                        <Field>
                            <FieldLabel htmlFor='nome'>Nome</FieldLabel>
                            <Input id='nome' placeholder='Digite seu nome' type='text' required />
                        </Field>

                        <Field>
                            <FieldLabel htmlFor='email'>Email</FieldLabel>
                            <Input id='email' placeholder='Digite seu email (Ex: exemplo@gmail.com)' type='email' required />
                        </Field>

                        <Field>
                            <FieldLabel htmlFor='password'>Senha</FieldLabel>
                            <Input id='password' placeholder='Digite sua senha' type='password' required />
                        </Field>

                        <Button type="submit">Submit</Button>
                    </FieldGroup>
                </form>
            </div>
        </div>
    )
}

export default SignIn