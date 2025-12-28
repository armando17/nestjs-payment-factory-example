export interface PaymentProvider {
  processPayment(amount: number, currency: string): Promise<string>;
  refundPayment(transactionId: string, amount: number): Promise<string>;
}

export interface PaymentProviderFactory {
  createPaymentProvider(): PaymentProvider;
}
