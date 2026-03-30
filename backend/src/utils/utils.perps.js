export const _pnl = (trade) => {
  const { entry, exit, size, leverage, fee } = trade;
  if (!entry || !exit || !size || !leverage || entry <= 0 || exit <= 0 || size <= 0 || leverage <= 0) {
    throw new Error('Invalid trade parameters');
  }
  const feeRate = fee / 100;
  const notionalSize = size * leverage;
  const priceChangePercent = (exit - entry) / entry;
  const grossPnl = notionalSize * priceChangePercent;
  const actualFee = notionalSize * feeRate * 2;
  const netPnl = grossPnl - actualFee;
  return {
    netPnl: Number(netPnl.toFixed(4)),  // Round to 4 decimal places
    actualFee: Number(actualFee.toFixed(4))
  };
};

/**
* Apply fees to a perpetual trade
* @param {number} volume       - Position size in USDC (notional value)
* @param {number} feePercent   - Fee in percent (e.g. 0.035 for 0.035%)
* @param {number} openPrice    - Entry price (not used for fee calc, kept for compatibility)
* @param {number} closePrice   - Exit price (not used for fee calc, kept for compatibility)
* @param {number} profit       - Gross PnL in USDC (before fees)
* @param {number} leverage     - Leverage (default 1) — not needed for fee calc in most perps
* @returns {{netPnl: number, actualFee: number}}
*/
export const _applyFees = (volume, feePercent, openPrice, closePrice, profit, leverage = 1) => {
  const feeRate = feePercent / 100;

  // Standard perp model: fee on notional value both when opening and closing
  const openingFee = volume * feeRate;
  const closingFee = volume * feeRate;
  const actualFee = openingFee + closingFee;   // total fee paid in USDC

  const netPnl = profit - actualFee;

  return {
    netPnl: Number(netPnl.toFixed(2)),
    actualFee: Number(actualFee.toFixed(2))
  };
};

export const _applySlippage = (profit, highestSlippage) => {
  const getRandomSlippage = () => {
    // Mean around 0.004, std dev 0.002, clamp to [0, 0.01]
    let mean = 0.004;
    let stdDev = 0.002;
    let vslippage = mean + stdDev * (Math.random() * 2 - 1); // uniform approximation
    // Clamp to min/max
    vslippage = Math.max(0, Math.min(0.01, vslippage));
    //console.log(`\nslippage: ${vslippage} `)
    if (vslippage > highestSlippage) {
      highestSlippage = vslippage;
    }
    return vslippage;
  };
  // getRandomSlippage()
  // this.provider.slippage.value
  const profitWithSlippage = (profit - (profit * getRandomSlippage()));
  const actualSlippage = profit - profitWithSlippage;
  //this.totalSlippage += actualSlippage;
  //console.log(`slippage amount: ${actualSlippage} \nprofit without slippage: ${profit} with slippage: ${profitWithSlippage}`)
  return {
    profitWithSlippage,
    actualSlippage
  };
};

