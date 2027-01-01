import { IsDateString, IsEnum, IsInt, IsNotEmpty, IsNumber, IsOptional, IsPositive, IsString, Length } from "class-validator";
import { Transform } from "class-transformer";
import { ExpenseClassification } from "@prisma/client";
import { PartialType } from "@nestjs/mapped-types";

export class BaseFinancialEntryDTO {
    @Transform(({ value }) => (typeof value === 'string' ? value.trim().toLowerCase() : value))
    @IsString({ message: "Digite uma descrição válida." })
    @Length(3, 150, { message: "A descrição deve ter entre 3 e 150 caracteres." })
    @IsOptional()
    description: string;

    @IsNumber({ maxDecimalPlaces: 2 }, { message: "Digite um valor válido com até 2 casas decimais." })
    @IsPositive({ message: "Digite um valor válido." })
    @IsNotEmpty({ message: "O campo valor é obrigatório." })
    amount: number;

    @IsDateString({ strict: true }, { message: "Digite uma data válida." })
    @IsNotEmpty({ message: "O campo data é obrigatório." })
    date: Date;

    @IsInt()
    @IsPositive()
    @IsOptional()
    establishmentId: number
}

export class ExpensesDTO extends BaseFinancialEntryDTO {
    @IsEnum(ExpenseClassification)
    @IsNotEmpty()
    classification: ExpenseClassification

    @IsInt({ message: "Digite uma quantidade de parcelas válida." })
    @IsPositive({ message: "Digite uma quantidade de parcelas válida." })
    @IsOptional()
    installmentCount: number

    @IsInt()
    @IsPositive()
    @IsNotEmpty({ message: "Escolha um tipo de gasto." })
    expenseTypeId: number
}

export class UpdateExpenseDTO extends PartialType(ExpensesDTO, { skipNullProperties: false }) {}
