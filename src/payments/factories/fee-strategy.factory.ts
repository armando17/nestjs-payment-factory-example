import { Injectable } from '@nestjs/common';
import { PaymentMethod } from './payment.factory';
import { FeeStrategy } from '../strategies/fee-strategy.interface';
import { StripeFeeStrategy } from '../strategies/stripe-fee.strategy';
import { PaypalFeeStrategy } from '../strategies/paypal-fee.strategy';

@Injectable()
export class FeeStrategyFactory {
  create(method: PaymentMethod): FeeStrategy {
    switch (method) {
      case PaymentMethod.STRIPE:
        return new StripeFeeStrategy();
      case PaymentMethod.PAYPAL:
        return new PaypalFeeStrategy();
      default:
        throw new Error('Fee strategy not found');
    }
  }
}
