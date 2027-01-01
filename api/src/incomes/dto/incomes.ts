import { PartialType } from "@nestjs/mapped-types";
import { IsEnum, IsNotEmpty } from "class-validator";
import { IncomeType } from "@prisma/client";
import { BaseFinancialEntryDTO } from "../../expenses/dto/expenses.js";

export class IncomesDTO extends BaseFinancialEntryDTO {
    @IsEnum(IncomeType)
    @IsNotEmpty()
    incomeType: IncomeType;
}

export class UpdateIncomeDTO extends PartialType(IncomesDTO, { skipNullProperties: false }) {}
