'use strict';

export default {
  up: async (queryInterface, Sequelize) => {
    const demoBacktests = [
      {
        strategy_id: 1,
        statement: JSON.stringify({
          totalTrades: 50,
          winRate: 65,
          profitFactor: 1.8,
          netProfit: 1250.50
        }),
        candles: JSON.stringify([
          { time: '2023-09-01T00:00:00', open: 1920.50, high: 1925.30, low: 1918.20, close: 1923.40 }
        ]),
        history: JSON.stringify([
          { type: 'BUY', entry: 1920.50, exit: 1925.30, profit: 48.00 }
        ]),
        logs: JSON.stringify([
          
        ]),
        config: JSON.stringify({
          period: 14,
          stopLoss: 15,
          takeProfit: 30
        }),
        start_date: new Date('2023-09-01'),
        end_date: new Date('2023-09-30'),
        created_at: new Date('2023-09-15T09:00:00'),
        updated_at: new Date('2023-09-15T09:00:00')
      },
      {
        strategy_id: 2,
        statement: JSON.stringify({
          totalTrades: 100,
          winRate: 58,
          profitFactor: 1.5,
          netProfit: 850.75
        }),
        candles: JSON.stringify([
          { time: '2023-10-01T00:00:00', open: 1.0840, high: 1.0855, low: 1.0830, close: 1.0845 }
        ]),
        history: JSON.stringify([
          { type: 'SELL', entry: 1.0855, exit: 1.0830, profit: 25.00 }
        ]),
        logs:JSON.stringify([
          
        ]),
        config: JSON.stringify({
          period: 5,
          stopLoss: 20,
          takeProfit: 30
        }),
        start_date: new Date('2023-10-01'),
        end_date: new Date('2023-10-15'),
        created_at: new Date('2023-10-01T07:00:00'),
        updated_at: new Date('2023-10-01T07:00:00')
      }
    ];

    await queryInterface.bulkInsert('strategy_backtests', demoBacktests, {});
  },

  down: async (queryInterface, Sequelize) => {
    try{
      await queryInterface.bulkDelete('strategy_backtests', null, {});
    }catch(error){

    }
   
  }
};
