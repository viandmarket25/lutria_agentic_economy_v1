const  vaults = [
        {
          id: 'vault-001',
          name: 'BTC Alpha Strategy',
          strategy: 'MA Crossover',
          symbol: 'BTCUSD',
          balance: 12450.67,
          dailyPnL: 245.67,
          totalPnL: 1250.45,
          roi: 11.2,
          currency: 'USDT',
          status: 'active',
          createdAt: Date.now() - 86400000 * 15, // 15 days ago
          lastActivity: Date.now() - 1800000 // 30 min ago
        },
        {
          id: 'vault-002',
          name: 'ETH Scalper Pro',
          strategy: 'RSI Scalper',
          symbol: 'ETHUSD',
          balance: 8920.34,
          dailyPnL: -45.23,
          totalPnL: 890.12,
          roi: 10.8,
          currency: 'USDT',
          status: 'active',
          createdAt: Date.now() - 86400000 * 22, // 22 days ago
          lastActivity: Date.now() - 600000 // 10 min ago
        },
        {
          id: 'vault-003',
          name: 'SOL Grid Master',
          strategy: 'Grid Bot',
          symbol: 'SOLUSD',
          balance: 5670.89,
          dailyPnL: 0,
          totalPnL: 567.89,
          roi: 11.1,
          currency: 'USDT',
          status: 'paused',
          createdAt: Date.now() - 86400000 * 8, // 8 days ago
          lastActivity: Date.now() - 3600000 // 1 hour ago
        },
        {
          id: 'vault-004',
          name: 'XRP Momentum',
          strategy: 'Momentum',
          symbol: 'XRPUSD',
          balance: 3240.56,
          dailyPnL: 78.90,
          totalPnL: -123.45,
          roi: -3.7,
          currency: 'USDT',
          status: 'active',
          createdAt: Date.now() - 86400000 * 5, // 5 days ago
          lastActivity: Date.now() - 900000 // 15 min ago
        },
        {
          id: 'vault-005',
          name: 'Multi-Asset Hedge',
          strategy: 'Mean Reversion',
          symbol: 'BTCUSD',
          balance: 0,
          dailyPnL: 0,
          totalPnL: 234.67,
          roi: 0,
          currency: 'USDT',
          status: 'closed',
          createdAt: Date.now() - 86400000 * 30, // 30 days ago
          lastActivity: Date.now() - 86400000 * 2 // 2 days ago
        }
      ]

      export default vaults;