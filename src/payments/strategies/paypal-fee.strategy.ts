// strategies/paypal-fee.strategy.ts
import { FeeStrategy } from './fee-strategy.interface';

export class PaypalFeeStrategy implements FeeStrategy {
  calculate(amount: number): number {
    return amount * 0.035;
  }
}
