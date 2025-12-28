import { Module } from '@nestjs/common';
import { PaymentsService } from './payments.service';
import { PaymentsController } from './payments.controller';
import { PaymentFactory } from './factories/payment.factory';
import { FeeStrategyFactory } from './factories/fee-strategy.factory';
import { PaymentAdapterFactory } from './factories/payment-adapter.factory';
import { PaymentTemplateFactory } from './factories/payment-template.factory';
import { StripeProvider } from './providers/stripe.provider';
import { PaypalProvider } from './providers/paypal.provider';

@Module({
  controllers: [PaymentsController],
  providers: [
    PaymentsService,
    StripeProvider,
    PaypalProvider,
    PaymentFactory,
    FeeStrategyFactory,
    PaymentAdapterFactory,
    PaymentTemplateFactory,
  ],
})
export class PaymentsModule {}
