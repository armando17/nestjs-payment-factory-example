import { Injectable } from '@nestjs/common';
import { CreatePaymentDto } from './dto/create-payment.dto';
import { PaymentTemplateFactory } from './factories/payment-template.factory';

@Injectable()
export class PaymentsService {
  constructor(
    private readonly paymentTemplateFactory: PaymentTemplateFactory,
  ) {}
  async processPayment(createPaymentDto: CreatePaymentDto) {
    const method = createPaymentDto.method;
    const amount = createPaymentDto.amount;

    const paymentFlow = this.paymentTemplateFactory.create(method);
    return paymentFlow.process(amount);
  }
}
