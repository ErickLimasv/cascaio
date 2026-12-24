import { IsDateString, IsEnum, IsInt, IsNotEmpty, IsNumber, IsOptional, IsPositive, IsString, Length } from "class-validator";
import { Transform } from "class-transformer";
import { ClassificacaoGasto } from "@prisma/client";

export class ExpensesDTO {
    @Transform(({value}) => (typeof value === 'string' ? value.trim().toLowerCase() : value))
    @IsString({message: "Digite uma descrição válida."})
    @Length(3, 150, {message: "A descrição deve ter entre 3 e 150 caracteres."})
    @IsOptional()
    descricao: string;

    @IsNumber({ maxDecimalPlaces: 2 }, {message: "Digite um valor válido com até 2 casas decimais."})
    @IsPositive({message: "Digite um valor válido."})
    @IsNotEmpty({message: "O campo valor é obrigatório."})
    valor: number;

    @IsDateString({strict: true}, {message: "Digite uma data válida."})
    @IsNotEmpty({message: "O campo data é obrigatório."})
    data: Date;

    @IsEnum(ClassificacaoGasto)
    @IsNotEmpty()
    classificacao: ClassificacaoGasto

    @IsInt({message: "Digite uma quantidade de parcelas válida."})
    @IsPositive({message: "Digite uma quantidade de parcelas válida."})
    @IsOptional()
    quantidadeParcelas: number

    @IsInt()
    @IsPositive()
    @IsNotEmpty({message: "Escolha um tipo de gasto."})
    idTipoGasto: number

    @IsInt()
    @IsPositive()
    @IsOptional()
    idEstabelecimento: number
}