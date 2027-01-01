import { Transform } from "class-transformer";
import { IsDateString, IsOptional, Matches, IsNotEmpty, IsString, Length } from "class-validator";

export class EstablishmentDTO {
    @Transform(({value}) => (typeof value === 'string' ? value.trim().toLowerCase() : value))
    @IsString({message: "Digite um nome válido."})
    @Length(3, 150, {message: "O nome deve ter entre 3 e 150 caracteres."})
    @IsNotEmpty({message: "O nome é um campo obrigatório."})
    name: string;
}

export class GetEstablishmentDTO {
    id: number;
    name: string;
}
export class EstablishmentPeriodDTO {
    @IsOptional()
    @Matches(/^\d{4}-\d{2}-\d{2}$/)
    @IsDateString({ strict: true })
    from?: string;

    @IsOptional()
    @Matches(/^\d{4}-\d{2}-\d{2}$/)
    @IsDateString({ strict: true })
    to?: string;
}
