import { PaymentTemplate } from './payment.template';
import { StripeProvider } from '../providers/stripe.provider';
import { FeeStrategy } from '../strategies/fee-strategy.interface';
import { PaymentAdapter } from '../adapters/payment-adapter.interface';

export class StripePaymentTemplate extends PaymentTemplate {
  constructor(
    feeStrategy: FeeStrategy,
    adapter: PaymentAdapter,
    private readonly stripeProvider: StripeProvider,
  ) {
    super(feeStrategy, adapter);
  }

  protected executePayment(total: number) {
    return this.stripeProvider.processPayment(total, '$');
  }
}
