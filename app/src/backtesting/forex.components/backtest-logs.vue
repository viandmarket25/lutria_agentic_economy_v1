<template>
    <div class="w-full overflow-y-scroll h-full  ">
       <!--- {{  logs  }}  -->   
      <LogsReadonlyEditor 
        :logs="formatLogsToString(displayLogs)"
        :theme="theme"
        instance-id="backtest-logs-editor" 
      />
      <div v-if="logs.length === 0 " class="opacity-20 my-10 flex justify-center min-h-[60px]">
        <span class="flex flex-col justify-center items-center">
          <svg class="w-6 h-6 text-theme-tertiary " viewBox="0 0 24 24" fill="none">
            <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" stroke="currentColor" stroke-width="1.4"/>
            <path d="M13 2v7h7" stroke="currentColor" stroke-width="1.4"/>
          </svg>
          <span class="mt-3 text-[11px] text-theme-secondary">No logs found</span>
        </span>
      </div>
  
      <!-- Logs list -->
      <div v-if="false" class="space-y-0.5 font-mono text-[12px]  p-0.1 ">
        <div v-for=" (log, index) in displayLogs" :key="log.id" 
             class="flex items-start hover:bg-theme-tertiary/10 rounded px-1 py-0.5">
                <!-- Log level indicator 
                <span :class="{
                  'text-blue-500/75 bg-blue-500/5': log.level === 'INFO',
                  'text-yellow-500/75 bg-yellow-500/5': log.level === 'WARN',
                  'text-red-500/75 bg-red-500/5': log.level === 'ERROR'
                }" class="mr-2 px-1 rounded text-[9px] font-medium uppercase tracking-wider">{{log.level}}</span>

              -->
                <!-- Timestamp 
                <span class="text-theme-tertiary mr-2 opacity-60 tabular-nums">{{formatDate(log.timestamp)}}</span>

            -->
                <!-- Message -->
          <span class="text-theme-secondary font-medium ">
           <span class=" text-theme-tertiary "> {{ index }} </span>
            
            {{log.message}}</span>
        </div>
      </div>
    </div>
</template>

<script>


// {
//     type: 'OPEN',
//     position: {
//       uiType: 45805.329999999994,
//       type: 'ORDER_TYPE_SELL',
//       openPrice: 45805.329999999994,
//       stopLoss: 45877.556,
//       takeProfit: 45596.716,
//       volume: 0.05,
//       openTime: 1704816000000,
//       currentPrice: 45877.556
//     },
//     timestamp: '2025-04-12T10:29:43.944Z'
//   },


import LogsReadonlyEditor from "./log-readonly-editor.vue"

export default {
  name: 'BacktestLogs',
  
  props: {
    logs: {
      type: Array,
      default: () => []
    },
    theme:{
            type: String,
            required: false,
        }
  },

  components:{
    LogsReadonlyEditor,
  },
  data() {
    return {
      mockLogs: [
        {
          id: 1,
          level: 'INFO',
          message: 'Starting backtest simulation for EURUSD...',
          timestamp: new Date().toISOString()
        },
        {
          id: 2,
          level: 'WARN',
          message: 'Insufficient historical data for period 2023-01-01 to 2023-01-05',
          timestamp: new Date().toISOString()
        },
        {
          id: 3,
          level: 'ERROR',
          message: 'Failed to process tick data: Invalid price format',
          timestamp: new Date().toISOString()
        }
      ]
    }
  },

  computed: {
    displayLogs() {

      if( this.logs.length ){
        return this.logs.map((log, index) => {
          
          return {
            id: index,
            level: log.level || log.type || 'INFO',
            message: log.message || `${ log.position.openPrice } `,
            timestamp: log.timestamp || new Date().toISOString()
          }
        })

      }
      return this.mockLogs // this.logs.length > 0 ? this.logs : this.mockLogs
    }
  },

  methods: {
    formatDate(timestamp) {
      return new Intl.DateTimeFormat('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      }).format(new Date(timestamp))
        .toLowerCase()
        .replace(/\s/g, '')
    },
    formatLogsToString(logs) {
      return logs.map(log => {
        const timestamp = this.formatDate(log.timestamp);
        const level = log.level ? `[${log.level}]` : '';
        return `${timestamp} ${level} ${log.message}`;
      }).join('\n');
    }
  }
}
</script>

<style scoped>
.tabular-nums {
  font-variant-numeric: tabular-nums;
}
</style>