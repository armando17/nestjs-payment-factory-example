/* eslint-disable @typescript-eslint/require-await */
import { PaymentProvider } from '../interfaces/pyament-provider.interface';

export class StriperProvider implements PaymentProvider {
  async processPayment(amount: number, currency: string): Promise<string> {
    // Implement Stripe payment processing logic here
    return `Pago de ${currency}${amount} procesado con Stripe`;
  }

  async refundPayment(transactionId: string, amount: number): Promise<string> {
    // Implement Stripe refund logic here
    return `Reembolso de ${amount} para la transacción ${transactionId} procesado con Stripe`;
  }
}
