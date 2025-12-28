import { Injectable } from '@nestjs/common';
import { PaymentMethod } from './payment.factory';
import { PaymentAdapter } from '../adapters/payment-adapter.interface';
import { StripePaymentAdapter } from '../adapters/stripe-payment.adapter';
import { PaypalPaymentAdapter } from '../adapters/paypal-payment.adapter';

@Injectable()
export class PaymentAdapterFactory {
  create(method: PaymentMethod): PaymentAdapter {
    switch (method) {
      case PaymentMethod.STRIPE:
        return new StripePaymentAdapter();
      case PaymentMethod.PAYPAL:
        return new PaypalPaymentAdapter();
      default:
        throw new Error('Payment adapter not found');
    }
  }
}
