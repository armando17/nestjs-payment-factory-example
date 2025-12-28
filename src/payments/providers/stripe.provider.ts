/* eslint-disable @typescript-eslint/require-await */
import { Logger } from '@nestjs/common';
import { PaymentProvider } from '../interfaces/pyament-provider.interface';

export class StripeProvider implements PaymentProvider {
  async processPayment(amount: number, currency: string): Promise<unknown> {
    // Implement Stripe payment processing logic here
    Logger.log(`Processing Stripe payment of ${currency}${amount}`);
    return {
      id: 'pi_123',
      status: 'succeeded',
      amount_received: amount * 100,
    };
  }

  async refundPayment(transactionId: string, amount: number): Promise<boolean> {
    // Implement Stripe refund logic here
    Logger.log(
      `Refunding Stripe payment of ${amount} for transaction ${transactionId}`,
    );
    return true;
  }
}
