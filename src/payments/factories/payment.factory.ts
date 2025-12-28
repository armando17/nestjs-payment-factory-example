import { PaypalProvider } from '../providers/paypal.provider';
import { StriperProvider } from '../providers/stripe.provider';

export enum PaymentMethod {
  STRIPE = 'stripe',
  PAYPAL = 'paypal',
}

export enum PaymentCurrency {
  USD = '$',
  EUR = '€',
  GBP = '£',
}
export class PaymentFactory {
  create(method: PaymentMethod): PaypalProvider {
    switch (method) {
      case PaymentMethod.STRIPE:
        return new StriperProvider();
      case PaymentMethod.PAYPAL:
        return new PaypalProvider();
      default:
        throw new Error('Unsupported payment method');
    }
  }
}
