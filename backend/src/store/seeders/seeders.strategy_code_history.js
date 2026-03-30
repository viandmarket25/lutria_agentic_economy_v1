'use strict';

export default {
  up: async (queryInterface, Sequelize) => {
    const demoCodeHistories = [
      {
        strategy_id: 1,
        version_number: 1,
        code: `
function onTick() {
  if (isTrending('XAUUSD', TIMEFRAME_H4)) {
    openPosition('XAUUSD', 'BUY', 0.1);
  }
}`,
        change_description: 'Initial version of Gold Trend Follower',
        created_at: new Date('2023-09-15T10:00:00'),
        updated_at: new Date('2023-10-01T08:00:00')
      },
      {
        strategy_id: 2,
        version_number: 1,
        code: `
function onTick() {
  if (isScalpingCondition('EURUSD', TIMEFRAME_M15)) {
    openPosition('EURUSD', 'SELL', 0.2);
  }
}`,
        change_description: 'Initial version of EUR/USD Scalper',
        created_at: new Date('2023-10-01T08:00:00'),
        updated_at: new Date('2023-10-01T08:00:00')
      }
    ];

    await queryInterface.bulkInsert('strategy_code_history', demoCodeHistories, {});
  },

  down: async (queryInterface, Sequelize) => {
    try{
      await queryInterface.bulkDelete('strategy_code_history', null, {});
    }catch(error){

    }
   
  }
};
