import { PaymentResult } from './payment-result.interface';

export interface PaymentAdapter {
  adapt(response: unknown): PaymentResult;
}
