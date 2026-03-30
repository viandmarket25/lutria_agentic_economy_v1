
export class RiskEngine {
  constructor() {
    this.maxTransferSOL = 1;
  }

  validateTransfer(amount) {
    if (amount > this.maxTransferSOL) {
      throw new Error("Transfer exceeds max allowed limit");
    }
  }
}

export const riskEngine = new RiskEngine();
