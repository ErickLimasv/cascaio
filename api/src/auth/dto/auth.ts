import { UserRole } from '@prisma/client';
import { Transform } from 'class-transformer';
import { IsNumber, Min, Max, IsEmail, IsString, IsNotEmpty, Length, IsStrongPassword } from "class-validator";

export class SignUpDTO {
    @Transform(({value}) => (typeof value === 'string' ? value.trim().toLowerCase() : value))
    @IsString({message: "Digite um nome válido."})
    @Length(3, 150, {message: "O nome deve ter entre 3 e 150 caracteres."})
    @IsNotEmpty({message: "O nome é um campo obrigatório."})
    name: string;

    @Transform(({value}) => (typeof value === 'string' ? value.trim().toLowerCase() : value))
    @IsEmail({}, {message: "Digite um email válido."})
    @IsNotEmpty({message: "O email é um campo obrigatório."})
    @Length(5, 255, {message: "O Email deve ter mais de 5 caracteres."})
    email: string;

    @Transform(({value}) => (typeof value === 'string' ? value.trim() : value))
    @IsString({ message: 'Digite uma senha válida.' })
    @IsNotEmpty({message: "A senha é um campo obrigatório."})
    @IsStrongPassword(
        {
            minLength: 8,
            minLowercase: 1,
            minUppercase: 1,
            minNumbers: 1,
            minSymbols: 1,
        },
        {
            message: "A senha deve conter letras maiúsculas, minúsculas, números e caractere especial."
        }
    )
    password: string;
}

export class SignInDTO {
    @Transform(({value}) => (typeof value === 'string' ? value.trim().toLowerCase() : value))
    @IsEmail({}, {message: "Digite um email válido."})
    @IsNotEmpty({message: "O email é um campo obrigatório."})
    @Length(5, 255, {message: "O Email deve ter mais de 5 caracteres."})
    email: string;

    @Transform(({value}) => (typeof value === 'string' ? value.trim() : value))
    @IsString({ message: 'Digite uma senha válida.' })
    @IsNotEmpty({message: "A senha é um campo obrigatório."})
    password: string;
}

export class UpdateNameDTO {
    @Transform(({ value }) => typeof value === "string" ? value.trim().toLowerCase() : value)
    @IsString({ message: "Digite um nome válido." })
    @Length(3, 150, { message: "O nome deve ter entre 3 e 150 caracteres." })
    name: string;
}

export class AuthenticatedRequest {
    user: {
        id: number;
        name: string;
        email: string;
        role: UserRole
    }
}

export class UpdateSalaryDTO {
    @IsNumber({ maxDecimalPlaces: 2 })
    @Min(0.01, { message: "Informe um salário maior que zero." })
    @Max(99999999.99)
    netSalary: number;
}
