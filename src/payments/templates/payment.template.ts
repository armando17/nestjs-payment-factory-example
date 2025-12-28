import { PaymentAdapter } from '../adapters/payment-adapter.interface';
import { FeeStrategy } from '../strategies/fee-strategy.interface';

export abstract class PaymentTemplate {
  constructor(
    protected readonly feeStrategy: FeeStrategy,
    protected readonly adapter: PaymentAdapter,
  ) {}

  // TEMPLATE METHOD (flujo fijo)
  async process(amount: number) {
    this.validateAmount(amount);

    const fee = this.calculateFee(amount);
    const total = amount + fee;

    const rawResponse = await this.executePayment(total);
    const result = this.adapter.adapt(rawResponse);

    this.afterPayment(result);

    return {
      ...result,
      fee,
      total,
    };
  }

  // Pasos comunes
  protected validateAmount(amount: number) {
    if (amount <= 0) {
      throw new Error('Invalid payment amount');
    }
  }

  protected calculateFee(amount: number): number {
    return this.feeStrategy.calculate(amount);
  }

  // Pasos variables
  protected abstract executePayment(total: number): Promise<unknown>;

  // Hook (opcional)
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  protected afterPayment(_result: unknown): void {
    // logging, events, metrics, etc.
  }
}
