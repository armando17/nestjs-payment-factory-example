import { PaymentAdapter } from './payment-adapter.interface';
import { PaymentResult } from './payment-result.interface';

export class PaypalPaymentAdapter implements PaymentAdapter {
  adapt(response: unknown): PaymentResult {
    const paypalResponse = response as {
      transactionId: string;
      state: string;
      gross_amount: number;
    };
    return {
      transactionId: paypalResponse.transactionId,
      status: paypalResponse.state === 'approved' ? 'success' : 'failed',
      amount: paypalResponse.gross_amount,
      provider: 'paypal',
    };
  }
}
