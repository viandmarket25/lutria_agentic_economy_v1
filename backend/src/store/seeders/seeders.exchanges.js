'use strict';

export default {
  up: async (queryInterface, Sequelize) => {
    const demoExchanges = [
      {
        name: 'MetaTrader 5',
        api_url: 'https://mt5.example.com',
        active: 1,
        created_at: new Date('2023-01-01'),
        updated_at: new Date('2023-01-01')
      },
      {
        name: 'Binance',
        api_url: 'https://api.binance.com',
        active: 1,
        created_at: new Date('2023-01-01'),
        updated_at: new Date('2023-01-01')
      }
    ];

    await queryInterface.bulkInsert('exchanges', demoExchanges, {});
  },

  down: async (queryInterface, Sequelize) => {
    try{
      await queryInterface.bulkDelete('exchanges', null, {});
    }catch(error){

    }
   
  }
};