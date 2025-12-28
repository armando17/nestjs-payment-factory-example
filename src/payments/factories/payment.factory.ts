import { PaypalProvider } from '../providers/paypal.provider';
import { StripeProvider } from '../providers/stripe.provider';

export enum PaymentMethod {
  STRIPE = 'stripe',
  PAYPAL = 'paypal',
}

export enum PaymentCurrency {
  USD = 'USD',
  EUR = 'EUR',
  GBP = 'GBP',
}
export class PaymentFactory {
  create(method: PaymentMethod): PaypalProvider {
    switch (method) {
      case PaymentMethod.STRIPE:
        return new StripeProvider();
      case PaymentMethod.PAYPAL:
        return new PaypalProvider();
      default:
        throw new Error('Unsupported payment method');
    }
  }
}
