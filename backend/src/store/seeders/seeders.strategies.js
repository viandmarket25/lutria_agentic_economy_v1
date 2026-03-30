'use strict';

export default {
  up: async (queryInterface, Sequelize) => {
    const demoStrategies = [
      {
        user_id: 1,
        exchange_id: 1,
        auth: 'default',
        name: 'Gold Trend Follower',
        description:'',
        statement: '{}',
        state: '{}',
        code: 'return {entry: "buy", stopLoss: 1800, takeProfit: 1900}',
        active: 1,
        deployed: 0,
        config: '{}',
        symbol: 'XAUUSD',
        timeframe: 'H4',
        created_at: new Date('2023-09-15'),
        updated_at: new Date('2023-09-15')
      },
      {
        user_id: 2,
        exchange_id: 1,
        auth: 'default',
        name: 'EUR/USD Scalper',
        description:'',
        statement: '{}',
        state: '{}',
        code: 'return {entry: "sell", stopLoss: 1.0500, takeProfit: 1.0450}',
        active: 1,
        deployed: 0,
        config: '{}',
        symbol: 'EURUSD',
        timeframe: 'M15',
        created_at: new Date('2023-10-01'),
        updated_at: new Date('2023-10-01')
      }
    ];

    await queryInterface.bulkInsert('strategies', demoStrategies, {});
  },

  down: async (queryInterface, Sequelize) => {
    try{
      await queryInterface.bulkDelete('strategies', null, {});
    }catch(error){

    }
   
  }
};
