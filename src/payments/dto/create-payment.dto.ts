import {
  IsEnum,
  IsNumber,
  IsPositive,
  ValidationArguments,
} from 'class-validator';
import { PaymentCurrency, PaymentMethod } from '../factories/payment.factory';
import { enumErrorMessage } from 'src/common/validators/enum-message.helper';
import { Type } from 'class-transformer';

export class CreatePaymentDto {
  @IsEnum(PaymentMethod, {
    message: enumErrorMessage('payment method'),
  })
  method: PaymentMethod;

  @Type(() => Number)
  @IsNumber(
    { maxDecimalPlaces: 2 },
    { message: 'amount must be a number with up to 2 decimal places' },
  )
  @IsPositive()
  amount: number;

  @IsEnum(PaymentCurrency, {
    message: enumErrorMessage('currency'),
  })
  currency: PaymentCurrency;
}
