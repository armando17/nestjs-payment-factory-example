export interface PaymentResult {
  transactionId: string;
  status: 'success' | 'failed';
  amount: number;
  provider: string;
}
