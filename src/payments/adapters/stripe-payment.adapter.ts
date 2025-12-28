import { PaymentAdapter } from './payment-adapter.interface';
import { PaymentResult } from './payment-result.interface';

export class StripePaymentAdapter implements PaymentAdapter {
  adapt(response: unknown): PaymentResult {
    const stripeResponse = response as {
      id: string;
      status: string;
      amount_received: number;
    };
    return {
      transactionId: stripeResponse.id,
      status: stripeResponse.status === 'succeeded' ? 'success' : 'failed',
      amount: stripeResponse.amount_received / 100,
      provider: 'stripe',
    };
  }
}
