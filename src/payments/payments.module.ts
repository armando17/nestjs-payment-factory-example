import { Module } from '@nestjs/common';
import { PaymentsService } from './payments.service';
import { PaymentsController } from './payments.controller';
import { PaymentFactory } from './factories/payment.factory';

@Module({
  controllers: [PaymentsController],
  providers: [PaymentsService, PaymentFactory],
})
export class PaymentsModule {}
