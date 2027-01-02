import { BadRequestException, Param } from '@nestjs/common';

export const RecordId = () => Param('id', {
  transform(value: number) {
    if (!Number.isInteger(value) || value < 1 || value > 2147483647) {
      throw new BadRequestException('Identificador inválido.');
    }
    return value;
  },
});
