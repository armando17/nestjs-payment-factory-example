import { Injectable } from '@nestjs/common';
import { CreatePaymentDto } from './dto/create-payment.dto';
import { PaymentFactory } from './factories/payment.factory';

@Injectable()
export class PaymentsService {
  constructor(private readonly paymentFactory: PaymentFactory) {}
  async processPayment(createPaymentDto: CreatePaymentDto) {
    const paymentProvider = this.paymentFactory.create(createPaymentDto.method);
    return paymentProvider.processPayment(
      createPaymentDto.amount,
      createPaymentDto.currency,
    );
  }
}
