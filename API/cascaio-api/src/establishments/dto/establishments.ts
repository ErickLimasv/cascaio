import { Transform } from "class-transformer";
import { IsNotEmpty, IsString, Length } from "class-validator";

export class EstablishmentDTO {
    @Transform(({value}) => (typeof value === 'string' ? value.trim().toLowerCase() : value))
    @IsString({message: "Digite um nome válido."})
    @Length(3, 150, {message: "O nome deve ter entre 3 e 150 caracteres."})
    @IsNotEmpty({message: "O nome é um campo obrigatório."})
    nome: string;
}

export class GetEstablishmentDTO {
    id: number;
    nome: string;
}