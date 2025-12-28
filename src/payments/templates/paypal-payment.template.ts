import { PaymentTemplate } from './payment.template';
import { PaypalProvider } from '../providers/paypal.provider';
import { FeeStrategy } from '../strategies/fee-strategy.interface';
import { PaymentAdapter } from '../adapters/payment-adapter.interface';

export class PaypalPaymentTemplate extends PaymentTemplate {
  constructor(
    feeStrategy: FeeStrategy,
    adapter: PaymentAdapter,
    private readonly paypalProvider: PaypalProvider,
  ) {
    super(feeStrategy, adapter);
  }

  protected executePayment(total: number) {
    return this.paypalProvider.processPayment(total, '$');
  }
}
