// strategies/stripe-fee.strategy.ts
import { FeeStrategy } from './fee-strategy.interface';

export class StripeFeeStrategy implements FeeStrategy {
  calculate(amount: number): number {
    return amount * 0.029 + 0.3;
  }
}
