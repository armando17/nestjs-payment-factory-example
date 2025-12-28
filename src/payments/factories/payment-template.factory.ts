import { Injectable } from '@nestjs/common';
import { PaypalProvider } from '../providers/paypal.provider';
import { StripeProvider } from '../providers/stripe.provider';
import { PaypalPaymentTemplate } from '../templates/paypal-payment.template';
import { StripePaymentTemplate } from '../templates/stripe-payment.template';
import { FeeStrategyFactory } from './fee-strategy.factory';
import { PaymentAdapterFactory } from './payment-adapter.factory';
import { PaymentMethod } from './payment.factory';

@Injectable()
export class PaymentTemplateFactory {
  constructor(
    private readonly feeStrategyFactory: FeeStrategyFactory,
    private readonly adapterFactory: PaymentAdapterFactory,
    private readonly stripeProvider: StripeProvider,
    private readonly paypalProvider: PaypalProvider,
  ) {}

  create(method: PaymentMethod) {
    const feeStrategy = this.feeStrategyFactory.create(method);
    const adapter = this.adapterFactory.create(method);

    switch (method) {
      case PaymentMethod.STRIPE:
        return new StripePaymentTemplate(
          feeStrategy,
          adapter,
          this.stripeProvider,
        );

      case PaymentMethod.PAYPAL:
        return new PaypalPaymentTemplate(
          feeStrategy,
          adapter,
          this.paypalProvider,
        );

      default:
        throw new Error('Payment template not supported');
    }
  }
}
