import { defineStore } from 'pinia'

export const useChartStore = defineStore('chart', {
  state: () => ({
    cachedData: {},
    theme: {
      dark: {
        colors: {
          bgColumns: '#17181b',
          lineChartLux: '#202020',
          tabActiveBgLux: '#27282c',
          tabActiveBorderLux: '#f2f2f2',
          tabInactiveBorderLux: '#f2f2f2',
          tabActiveTextLux: '#e5e5e5',
          tabInactiveTextLux: '#404040',
          borderLux: '#444444',
          borderColor: '#27293d',
          borderLux2: '#666666',
          bgLux: 'rgba(24, 24, 41, 0.89)',
          textMuted: '#9ca3af',
          bgCard: '#18181b',
          hover: 'rgba(255, 255, 255, 0.05)',
          bgPrimary: '#18181b',
          bgSecondary: '#ccc',
          bgTertiary: '#27272a',
          textPrimary: '#f3f4f6',
          textSecondary: '#d1d5db',
          textTertiary: '#9ca3af',
          border: '#27272a',
          accent: '#10b981',
          success: '#59cd90',
          error: '#dc2626'
        },
        chart: {
          // upColor: 'rgba(45,211,49,1)', //'#1cb454',      // Updated green
          // downColor: 'rgba(255,120,74,1)', //'#e11d48',    // Updated red
          // wickUpColor: 'rgba(45,211,49,1)', //'#1cb454',  // Updated green for wicks
          // wickDownColor: 'rgba(222,123,34,1)', //'#e11d48', // Updated red for wicks
          upColor: '#1cb454',      // Updated green
          downColor: '#e11d48',    // Updated red
          wickUpColor: '#1cb454',  // Updated green for wicks
          wickDownColor: '#e11d48', // Updated red for wicks
      
          background: '#17181b',
          textColor: 'rgba(146, 146, 146, 1)', //'#D9D9D9',
          gridColor: '#17181b',//'#101010',
          borderColor: '#27293d',
          positionRadius: '6px',
          positionBorderColor: '#aaa',
          positionTextColor: '#f1f1f1',
          positionBackgroundColor: 'rgba(17, 17, 17, 0.51)',
          watermarkTextColor: 'rgba(255, 255, 255, 0.09)',
        }
      },
      light: {
        colors: {
          bgColumns: '#ffffff',
          lineChartLux: '#f1f1f1',
          tabActiveBgLux: '#ffffff',
          tabActiveBorderLux: '#666666',
          tabInactiveBorderLux: '#cccccc',
          tabActiveTextLux: '#333333',
          tabInactiveTextLux: '#666666',
          borderLux: '#dddddd',
          borderLux2: '#999999',
          bgLux: 'rgba(255, 255, 255, 0.95)',
          textMuted: '#666666',
          bgCard: '#ffffff',
          hover: 'rgba(0, 0, 0, 0.05)',
          bgPrimary: '#ffffff',
          bgSecondary: '#f3f4f6',
          bgTertiary: '#e5e7eb',
          textPrimary: '#111827',
          textSecondary: '#374151',
          textTertiary: '#6b7280',
          border: '#e5e7eb',
          accent: '#10b981',
          success: '#59cd90',
          error: '#dc2626'
        },
        // chart: {
        //   upColor: 'rgba(45,211,49,1)', //'#1cb454',      // Updated green
        //   downColor: 'rgba(255,120,74,1)', //'#e11d48',    // Updated red
        //   wickUpColor: 'rgba(45,211,49,1)', //'#1cb454',  // Updated green for wicks
        //   wickDownColor: 'rgba(222,123,34,1)', //'#e11d48', // Updated red for wicks
        //   background: '#ffffff',
        //   textColor: '#131722',
        //   gridColor: '#ffffff',
        //   borderColor: '#dddddd',
        //   positionRadius: '6px',
        //   positionBorderColor: '#aaa',
        //   positionTextColor: '#404040',
        //   positionBackgroundColor: '#fdfdfd',
        //   watermarkTextColor: 'rgba(0, 0, 0, 0.3)',
        // }

        chart: {
          upColor: '#1cb454',      // Updated green
          downColor: '#e11d48',    // Updated red
          wickUpColor: '#1cb454',  // Updated green for wicks
          wickDownColor: '#e11d48', // Updated red for wicks
          background: '#ffffff',
          textColor: '#131722',
          gridColor: '#ffffff',
          borderColor: '#dddddd',
          positionRadius: '6px',
          positionBorderColor: '#aaa',
          positionTextColor: '#404040',
          positionBackgroundColor: '#fdfdfd',
          watermarkTextColor: 'rgba(0, 0, 0, 0.19)',
        }
      }
    },
    currentTheme: 'light'
  }),
  
  getters: {
    getCurrentTheme: (state) => state.theme[state.currentTheme],
    getChartTheme: (state) => state.theme[state.currentTheme].chart,
    getCachedData: (state) => (key) => state.cachedData[key],
  },
  
  actions: {
    setTheme(theme) {
      this.currentTheme = theme;
      const root = document.documentElement;
      const colors = this.theme[theme].colors;
      Object.entries(colors).forEach(([key, value]) => {
        root.style.setProperty(`--color-${key}`, value);
      });
    },
    
    cacheData(key, data, ttl = 300000) {
      const expiryTime = Date.now() + ttl;
      this.cachedData[key] = {
        data,
        expiry: expiryTime
      };
      
      setTimeout(() => {
        if (this.cachedData[key]) {
          delete this.cachedData[key];
        }
      }, ttl);
    },
    
 
    async fetchChartData(period, symbol) {
      const cacheKey = `${symbol}-${period}`;
      const cached = this.getCachedData(cacheKey);
      if (cached && cached.expiry > Date.now()) {
        return cached.data;
      }
      
      try {
        // Use market_chart endpoint instead of ohlc
        const response = await fetch(
          `https://api.coingecko.com/api/v3/coins/${symbol}/market_chart?vs_currency=usd&days=${period}`
        );
        const data = await response.json();
        
        // Extract prices and volumes from response
        const { prices, total_volumes } = data;
        
        // Create a volume lookup map
        const volumeMap = new Map(total_volumes.map(([time, vol]) => [time, vol]));
        
        // Format the data with volume
        const formattedData = [];
        for (let i = 0; i < prices.length; i++) {
          const timestamp = prices[i][0];
          const currentPrice = prices[i][1];
          const prevPrice = i > 0 ? prices[i-1][1] : currentPrice;
          
          formattedData.push({
            time: timestamp / 1000,
            open: prevPrice,
            high: Math.max(prevPrice, currentPrice),
            low: Math.min(prevPrice, currentPrice),
            close: currentPrice,
            volume: volumeMap.get(timestamp) || 0
          });
        }
        
        this.cacheData(cacheKey, formattedData);
        return formattedData;
      } catch (error) {
        console.error('Error fetching chart data:', error);
        throw error;
      }
    }


  },
  persist: {
    paths: ['currentTheme', 'cachedData']
  },
})