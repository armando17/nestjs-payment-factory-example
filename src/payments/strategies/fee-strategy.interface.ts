export interface FeeStrategy {
  calculate(amount: number): number;
}
