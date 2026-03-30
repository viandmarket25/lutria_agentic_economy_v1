<template>
  <div class="p-1 pl-[4px] z-10 ">

    <ConfirmDialog class=" z-50 " v-if="showConfirmDialog" :is-visible="showConfirmDialog" title="Delete Algo Version"
      message="Are you sure you want to delete this algo version? This action cannot be undone." confirm-text="Delete"
      cancel-text="Cancel" :on-confirm-callback="() => {
        //deleteStrategy(selectedAlgo.id)
        deleteAlgoVersion(selectedAlgoVersion.id)

      }" :on-cancel-callback="() => {
            showConfirmDialog = false
          }" />

    <div class="w-full h-full mx-auto p-0">
      <span v-if="Object.keys(groupedChanges).length === 0" class="my-10 flex justify-center min-h-[60px]">
        <span class="flex flex-col justify-center items-center">
           <div class="trading-animation">
                                <svg class=" w-7 h-7 " t="1736854845930" viewBox="0 0 1024 1024" version="1.1"
                                    xmlns="http://www.w3.org/2000/svg" p-id="1188" width="200" height="200">
                                    <path
                                        d="M832 810.65984h-106.65984v-302.8992a2.8672 2.8672 0 0 0-5.61152-0.83968 128.04096 128.04096 0 0 1-129.26976 90.23488 132.87424 132.87424 0 0 1-121.11872-135.0656v-35.4304A298.65984 298.65984 0 0 0 170.65984 725.34016V768a170.65984 170.65984 0 0 0 170.68032 170.65984h152.69888a42.45504 42.45504 0 0 1-24.69888-38.4v-46.91968h85.31968v46.91968a42.45504 42.45504 0 0 1-24.69888 38.4h134.7584a42.45504 42.45504 0 0 1-24.71936-38.4v-46.91968h85.34016v46.91968a42.45504 42.45504 0 0 1-24.71936 38.4h131.3792a64 64 0 0 0 0-128zM554.65984 170.65984l-128 85.34016V94.16704a21.34016 21.34016 0 0 1 36.43392-15.07328l91.56608 91.56608zM640 170.65984L768 256V94.16704a21.34016 21.34016 0 0 0-36.41344-15.07328L640 170.65984z"
                                        fill="#636363" p-id="1189"></path>
                                    <path
                                        d="M725.34016 170.65984H426.65984v128a170.65984 170.65984 0 1 0 341.34016 0v-128h-42.65984z m-202.67008 149.34016a31.98976 31.98976 0 1 1 0-64 31.98976 31.98976 0 0 1 0 64z m159.98976 0a31.98976 31.98976 0 1 1 0-64 31.98976 31.98976 0 0 1 0 64z"
                                        fill="#636363" p-id="1190"></path>
                                </svg>
                            </div>
          <span class="opacity-40 mt-3 text-[10.5px] text-theme-secondary">No Code changes found</span>
        </span>
      </span>

      <div v-else class="flex-1 h-full  ">

        <div v-for="(group, date) in groupedChanges" :key="date">
          <!-- Heading -->
          <!-- Items hover:opacity-70 -->
          <div v-for="(change, index) in group" :key="index"
            class="group flex z-40 cursor-pointer border-theme-lux gap-x-2">
            <!-- Icon text-theme-tertiary -->
            <div
              class="relative last:after:hidden after:absolute after:top-5 after:bottom-0 after:start-2.5 after:bg-theme-secondary after:w-[1px] after:-translate-x-[0.5px] after:bg-gray-200/30 dark:after:bg-neutral-700/50">
              <svg class=" text-orange-500 shrink-0 size-3.5 mt-1 ml-1 " xmlns="http://www.w3.org/2000/svg"
                width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"
                stroke-linecap="round" stroke-linejoin="round">
                <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"></path>
                <polyline points="14 2 14 8 20 8"></polyline>
                <line x1="16" x2="8" y1="13" y2="13"></line>
                <line x1="16" x2="8" y1="17" y2="17"></line>
                <line x1="10" x2="8" y1="9" y2="9"></line>
              </svg>
            </div>

            <!-- Right Content -->
            <div class=" grow pt-0.5 pb-4 relative">
              <h3 class=" z-30  flex items-center gap-x-1.5 text-[12px] font-medium text-theme-tertiary ">

                {{ change.type }}: v{{ change.version_number }}
                <span class="text-[10.5px] text-gray-500 dark:text-neutral-500 font-normal ml-1">
                  {{ formatDate(date) }} · {{ formatTime(change.date) }}
                </span>
              </h3>
              <p class="mt-0.5 text-[11px] text-theme-secondary dark:text-neutral-400">
                {{ change.change_description.substring(0, 40) }}...
              </p>

              <!-- New hover button -->
              <span
                class=" z-50 absolute -right-2 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 px-3 py-1 rounded-md bg-theme-primary/10 hover:bg-theme-primary/20 text-[11px] text-theme-primary">

                <CodeHistoryOptions class=" z-50" :callback="(item, algoP) => {
                  switch (item.action) {
                    case 'edit':
                      // Handle edit
                      console.log('Edit strategy');
                      break;
                    case 'duplicate':
                      // Handle duplicate
                      console.log('Duplicate strategy');
                      break;
                    case 'backtest':
                      // Handle backtest
                      console.log('Backtest strategy');
                      break;
                    case 'view-changes':
                      // Handle backtest
                      console.log('Backtest strategy');
                      break;
                    case 'delete':
                      // Handle delete
                      console.log('Delete strategy');
                      showConfirmDialog = true;
                      //this.deleteStrategy( algoP.id)
                      //selectAlgo = algoP.id

                      break;
                  }
                }" :dropdown="algoOptions" :content="change.change_description.substring(0, 40)" 
                
                :setAlgoVersion="(algoVersionP) => {
                  selectedAlgoVersion = algoVersionP

                }" :algo="change" />
              </span>
            </div>
          </div>
        </div>
      </div>

    
    </div>
  </div>
</template>

<script>

import ConfirmDialog from "@/backtesting/custom.components/confirm-dialog.vue";
import CodeHistoryOptions from "@/backtesting/custom.components/options.code.history.vue";

export default {
  props: {
    isVisible: {
        type: Boolean,
        default: false
    },
    title: {
        type: String,
        default: 'Confirm Action'
    },
    code_history: {
        type: Object,
        required: true
    },
   
  },
  components: {
    ConfirmDialog,
    CodeHistoryOptions
  },
  data() {
    return {
      selectedAlgoVersion: null,
      showConfirmDialog: false,
      codeChanges: [
        {
          type: "Update",
          date: "2024-01-10",
          linesChanged: 12,
          author: "John Doe",
          strategy_id: 101,
          version_number: 2,
          change_description: "Refactored EMA crossover logic for clarity and performance.",
          code: "if (fastEMA > slowEMA) { signal = 'buy'; } else { signal = 'sell'; }"
        },
        {
          type: "Fix",
          date: "2024-01-09",
          linesChanged: 8,
          author: "Jane Smith",
          strategy_id: 203,
          version_number: 5,
          change_description: "Corrected RSI calculation and applied threshold filter.",
          code: "const rsi = calculateRSI(data); if (rsi < 30) buy(); else if (rsi > 70) sell();"
        },
        {
          type: "Add",
          date: "2024-01-08",
          linesChanged: 50,
          author: "Alice Johnson",
          strategy_id: 302,
          version_number: 1,
          change_description: "Initial commit: added history viewer for strategy changes.",
          code: "<template><div v-for='change in codeChanges'>{{ change.file }}</div></template>"
        }
      ],
      algoOptions: {
        icon: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 13.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z" fill="currentColor"/>
                        <path d="M19.5 13.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z" fill="currentColor"/>
                        <path d="M4.5 13.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z" fill="currentColor"/>
                    </svg>`,
        selected: 0,
        useSearch: false,
        note: "",
        list: [
          //           {
          //             name: "Edit", action: "edit", icon: `<svg class=" relative -top-[1px] text-theme-tertiary cursor-pointer  inline-flex  w-5 h-5 "  width="40" height="40" viewBox="0 0 40 40" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
          // <path d="M25.3324 18.6044L21.3957 14.6676L19.9815 13.2534L11.4057 21.8292L11.3088 21.9259C10.848 22.3851 10.429 22.8027 10.2064 23.3506C9.98383 23.8985 9.99294 24.49 10.003 25.1403L10.005 25.2773L10.0302 27.1179L10.0309 27.1702C10.0362 27.5594 10.0413 27.9437 10.0881 28.2619C10.1412 28.623 10.2647 29.0396 10.6126 29.3875C10.9605 29.7354 11.3771 29.8589 11.7382 29.912C12.0563 29.9587 12.4405 29.9639 12.8296 29.9691L12.8822 29.9698L14.7227 29.9951L14.8595 29.9971C15.51 30.0071 16.1015 30.0162 16.6495 29.7936C17.1974 29.5711 17.615 29.1521 18.0741 28.6913L18.1708 28.5944L26.7467 20.0186L25.3324 18.6044Z" fill="currentColor"/>
          // <path d="M21.4211 27.9952C20.8688 27.9952 20.4211 28.4429 20.4211 28.9952C20.4211 29.5474 20.8688 29.9952 21.4211 29.9952L29.0001 29.9952C29.5523 29.9952 30.0001 29.5474 30.0001 28.9952C30.0001 28.4429 29.5523 27.9952 29.0001 27.9952L21.4211 27.9952Z" fill="currentColor"/>
          // <path d="M22.8103 13.2538L26.7462 17.1897L28.1606 18.6041C28.6254 18.1367 29.0274 17.7189 29.3221 17.3326C29.7053 16.8303 30.0001 16.2657 30.0001 15.5673C30.0001 14.869 29.7053 14.3043 29.3221 13.8021C28.9658 13.3351 28.4526 12.8219 27.8613 12.2308L27.7693 12.1387C27.1781 11.5475 26.665 11.0343 26.1979 10.6779C25.6957 10.2948 25.1311 10 24.4327 10C23.7344 10 23.1697 10.2948 22.6675 10.6779C22.2812 10.9727 21.8634 11.3747 21.396 11.8394L22.8103 13.2538Z" fill="currentColor"/>
          // </svg>

          // ` },

            {
            name: "View changes", action: "view-changes", callback: () => {
              alert()

            }, icon: `


<svg class=" relative -top-[1px] text-theme-tertiary  cursor-pointer  inline-flex  w-5 h-5 "  width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
<path fill-rule="evenodd" clip-rule="evenodd" d="M24 9.01477V12C24 13.1046 24.8954 14 26 14H28.9852C28.9313 13.559 28.7316 13.1459 28.4142 12.8284L25.1716 9.58579C24.8541 9.26836 24.441 9.06866 24 9.01477ZM9 14C9 10.134 12.134 7 16 7H23.7574C24.8182 7 25.8356 7.42143 26.5858 8.17157L29.8284 11.4142C30.5786 12.1644 31 13.1818 31 14.2426V26C31 29.866 27.866 33 24 33H16C12.134 33 9 29.866 9 26V14ZM14 21C13.4477 21 13 21.4477 13 22C13 22.5523 13.4477 23 14 23H25.5C26.0523 23 26.5 22.5523 26.5 22C26.5 21.4477 26.0523 21 25.5 21H14ZM13 18C13 17.4477 13.4477 17 14 17H20C20.5523 17 21 17.4477 21 18C21 18.5523 20.5523 19 20 19H14C13.4477 19 13 18.5523 13 18Z" fill="currentColor"/>
</svg>


` },
          {
            name: "Delete", action: "delete", callback: () => {
              alert()

            }, icon: `<svg class=" relative -top-[1px] text-red-400 cursor-pointer  inline-flex  w-5 h-5 "  width="40" height="40" viewBox="0 0 40 40" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
<path fill-rule="evenodd" clip-rule="evenodd" d="M20.5 7.00012L20.3649 7.00007C19.6097 6.99962 19.0392 6.99928 18.5441 7.1327C17.2088 7.49253 16.1693 8.5403 15.8131 9.87726C15.681 10.3731 15.6813 10.9446 15.6818 11.7054L15.6818 11.8401V12.2801H10C9.44772 12.2801 9 12.7278 9 13.2801C9 13.8324 9.44772 14.2801 10 14.2801H11.0513L12.2769 26.6062C12.3707 27.5497 12.4468 28.315 12.5574 28.9343C12.6717 29.5744 12.8346 30.1356 13.1422 30.6505C13.6317 31.4699 14.3523 32.1261 15.2135 32.5353C15.7552 32.7927 16.3285 32.9002 16.9744 32.9509C17.5988 33 18.3641 33 19.3065 33H21.6935C22.6359 33 23.4012 33 24.0256 32.9509C24.6715 32.9002 25.2448 32.7927 25.7865 32.5353C26.6477 32.1261 27.3683 31.4699 27.8578 30.6505C28.1654 30.1356 28.3283 29.5744 28.4426 28.9343C28.5532 28.315 28.6293 27.5496 28.7231 26.6061L29.9487 14.2801H31C31.5523 14.2801 32 13.8324 32 13.2801C32 12.7278 31.5523 12.2801 31 12.2801H25.3182V11.8401L25.3182 11.7054C25.3187 10.9446 25.319 10.3731 25.1869 9.87726C24.8307 8.5403 23.7912 7.49253 22.4559 7.1327C21.9608 6.99928 21.3903 6.99962 20.6351 7.00007L20.5 7.00012ZM17.6818 12.2801H23.3182V11.8401C23.3182 10.8833 23.3097 10.6 23.2543 10.3922C23.0809 9.74139 22.5767 9.23658 21.9355 9.0638C21.7314 9.00879 21.4524 9.00011 20.5 9.00011C19.5476 9.00011 19.2686 9.00879 19.0645 9.0638C18.4233 9.23658 17.9191 9.74139 17.7457 10.3922C17.6903 10.6 17.6818 10.8833 17.6818 11.8401V12.2801ZM17.0601 16.605C17.6097 16.5503 18.0995 16.9516 18.1542 17.5011L19.1087 27.1011C19.1634 27.6507 18.7622 28.1405 18.2126 28.1951C17.663 28.2498 17.1732 27.8486 17.1185 27.299L16.164 17.699C16.1094 17.1494 16.5106 16.6596 17.0601 16.605ZM23.9399 16.605C24.4894 16.6596 24.8906 17.1494 24.836 17.699L23.8815 27.299C23.8268 27.8486 23.337 28.2498 22.7874 28.1951C22.2378 28.1405 21.8366 27.6507 21.8913 27.1011L22.8458 17.5011C22.9005 16.9516 23.3903 16.5503 23.9399 16.605Z" fill="currentColor"/>
</svg>
` },
        ]
      }
    };
  },
  computed: {
    groupedChanges() {
      const groups = {};
      this.codeChanges.forEach(change => {
        const date = change.date;
        if (!groups[date]) {
          groups[date] = [];
        }
        groups[date].push(change);
      });
      return groups;
    }
  },

  mounted() {
 
    this.codeChanges = this.code_history.map(( change )=>{
      return {
          ...change,
          type: "Commit",
          date: change.created_at,
          linesChanged: 12,
          author: "Dev",
          strategy_id: change.strategy_id,
          version_number: change.version_number,
          change_description: change.change_description,
          code: change.code,
      }

    })
  },
  methods: {
       deleteAlgoVersion(id) {

            this.QSignal.retrieve('strategies/code_history/delete', {
                topic: 'strategies/code_history/delete',
                data: {
                    text: '',
                    versionId: id,
                    //config: JSON.stringify(this.config),
                },
            }, (data) => {
                //console.log(data) // data.data

                //this.commitObject.dropdownComponent = false

                this.showConfirmDialog = false
                //this.reloadStrategies();
                this.emitter.emit('alert', {
                    type: 'success',
                    message: 'Algo version deleted successfully'
                })

            })

        },
        async selectAlgoVersion(index) {

            // const algo = this.algos[index];
            // this.selectedAlgo = algo;
            // this.algoStateStore.setAlgo(algo);

            // emit backtesting
            // this.emitter.emit('nav/backtest', {
            //     type: 'success',
            //     message: ''
            // })


        },
    formatDate(dateString) {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-US', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
      });
    },
    formatTime(dateString) {
      const date = new Date(dateString);
      return date.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
      });
    }
  }
};
</script>

<style scoped>
/* Add any additional styles if needed */
</style>
