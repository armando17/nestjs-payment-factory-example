/* eslint-disable @typescript-eslint/require-await */
import { PaymentProvider } from '../interfaces/pyament-provider.interface';

export class PaypalProvider implements PaymentProvider {
  async processPayment(amount: number, currency: string): Promise<string> {
    // Implement PayPal payment processing logic here
    return `Pago de ${currency}${amount} procesado con PayPal`;
  }

  async refundPayment(transactionId: string, amount: number): Promise<string> {
    // Implement PayPal refund logic here
    return `Reembolso de ${amount} para la transacción ${transactionId} procesado con PayPal`;
  }
}
