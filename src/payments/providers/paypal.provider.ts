/* eslint-disable @typescript-eslint/require-await */
import { Logger } from '@nestjs/common';
import { PaymentProvider } from '../interfaces/pyament-provider.interface';

export class PaypalProvider implements PaymentProvider {
  async processPayment(amount: number, currency: string): Promise<unknown> {
    // Implement PayPal payment processing logic here
    Logger.log(`Processing PayPal payment of ${currency}${amount}`);
    return {
      transactionId: 'tx_456',
      state: 'approved',
      gross_amount: amount,
    };
  }

  async refundPayment(transactionId: string, amount: number): Promise<boolean> {
    // Implement PayPal refund logic here
    Logger.log(
      `Refunding PayPal payment of ${amount} for transaction ${transactionId}`,
    );
    return true;
  }
}
