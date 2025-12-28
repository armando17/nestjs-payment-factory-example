export interface PaymentProvider {
  processPayment(amount: number, currency: string): Promise<unknown>;
  refundPayment(transactionId: string, amount: number): Promise<unknown>;
}
