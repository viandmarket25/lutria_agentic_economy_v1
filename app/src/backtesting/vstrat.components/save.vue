<template>
    <div ref="BL" :class="dropdownStates.strategyForm ? 'z-50' : ''" class="dropdown relative z-40">
      <span 
        tabindex="0" 
        ref="closeBL"
        class="inline-flex items-center px-2.5 py-0.5 text-[12px] font-medium bg-[#f8f8f8] hover:bg-[#f0f0f0] rounded-lg border border-[#e5e5e5] cursor-pointer"
      >

        <svg class="w-3 h-3 mr-1"viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
 <path d="M15 8H8.6C8.03995 8 7.75992 8 7.54601 7.89101C7.35785 7.79513 7.20487 7.64215 7.10899 7.45399C7 7.24008 7 6.96005 7 6.4V3M17 21V14.6C17 14.0399 17 13.7599 16.891 13.546C16.7951 13.3578 16.6422 13.2049 16.454 13.109C16.2401 13 15.9601 13 15.4 13H8.6C8.03995 13 7.75992 13 7.54601 13.109C7.35785 13.2049 7.20487 13.3578 7.10899 13.546C7 13.7599 7 14.0399 7 14.6V21M21 9.32548V16.2C21 17.8802 21 18.7202 20.673 19.362C20.3854 19.9265 19.9265 20.3854 19.362 20.673C18.7202 21 17.8802 21 16.2 21H7.8C6.11984 21 5.27976 21 4.63803 20.673C4.07354 20.3854 3.6146 19.9265 3.32698 19.362C3 18.7202 3 17.8802 3 16.2V7.8C3 6.11984 3 5.27976 3.32698 4.63803C3.6146 4.07354 4.07354 3.6146 4.63803 3.32698C5.27976 3 6.11984 3 7.8 3H14.6745C15.1637 3 15.4083 3 15.6385 3.05526C15.8425 3.10425 16.0376 3.18506 16.2166 3.29472C16.4184 3.4184 16.5914 3.59135 16.9373 3.93726L20.0627 7.06274C20.4086 7.40865 20.5816 7.5816 20.7053 7.78343C20.8149 7.96237 20.8957 8.15746 20.9447 8.36154C21 8.59171 21 8.8363 21 9.32548Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
 </svg>
        Save
      </span>
  
      <div 
        v-if="dropdownStates.strategyForm"
        class="fixed inset-0  flex items-center justify-center"
      >
        <div class="w-[620px] border  overflow-hidden bg-[#f8f8f8] rounded-lg shadow-md  ">
          <div class="p-3 border-b border-[#e5e5e5] bg-[#f8f8f8]">
            <h3 class="text-[12px] font-semibold text-[#333]"> <svg class=" w-4 h-4 text-green-600 inline-flex mb-0.5 " xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ><path d="M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z"/><path d="M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"/><path d="M12 2v2"/><path d="M12 22v-2"/><path d="m17 20.66-1-1.73"/><path d="M11 10.27 7 3.34"/><path d="m20.66 17-1.73-1"/><path d="m3.34 7 1.73 1"/><path d="M14 12h8"/><path d="M2 12h2"/><path d="m20.66 7-1.73 1"/><path d="m3.34 17 1.73-1"/><path d="m17 3.34-1 1.73"/><path d="m11 13.73-4 6.93"/></svg> Save Strategy</h3>
          </div>
  
          <div class="p-4 space-y-4">
            <div class="space-y-2">
              <label class="block text-[12px] font-medium text-[#666]">Strategy Name</label>
              <input 
                v-model="strategy.name"
                class="w-full h-[30px] px-2 text-[12px] font-medium bg-[#f8f8f8] border border-[#e5e5e5] rounded-md focus:border-[#666] focus:outline-none"
                placeholder="Enter strategy name"
              >
            </div>
  
            <div class="space-y-3">
              <label class="block text-[12px] font-medium text-[#666]">MT5 Credentials</label>
              <input 
                v-model="mt5Auth.server"
                class="w-full h-[30px] px-2 text-[12px] font-medium bg-[#f8f8f8] border border-[#e5e5e5] rounded-md focus:border-[#666] focus:outline-none"
                placeholder="Server"
              >
              <input 
                v-model="mt5Auth.login"
                class="w-full h-[30px] px-2 text-[12px] font-medium bg-[#f8f8f8] border border-[#e5e5e5] rounded-md focus:border-[#666] focus:outline-none"
                placeholder="Login"
              >
              <input 
                type="password"
                v-model="mt5Auth.password"
                class="w-full h-[30px] px-2 text-[12px] font-medium bg-[#f8f8f8] border border-[#e5e5e5] rounded-md focus:border-[#666] focus:outline-none"
                placeholder="Password"
              >
            </div>
          </div>
  
          <div class="flex justify-end gap-2 p-3 bg-[#f8f8f8] border-t border-[#e5e5e5]">
            <button 
              @click="closeForm"
              class="px-3 py-1 text-[12px] font-medium text-[#666] hover:bg-[#f0f0f0] rounded"
            >
              Cancel
            </button>
            <button 
              @click="saveConfiguration"
              :disabled="loading || !isValid"
              class="px-3 py-1 text-[12px] font-medium text-white bg-[#000] hover:bg-[#555] rounded-md disabled:gray-50 disabled:cursor-not-allowed"
            >
              <span v-if="loading" class="inline-block w-3 h-3 mr-1 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
              {{ loading ? 'Saving...' : 'Save' }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </template>
  
  
  <script>
  export default {
    name: 'StrategyAuthForm',
    props: {
      code: {
        type: String,
        required: true
      },
      config: {
        type:  Object,
        required: true
      }
    },
    mounted() {
      this.GlobalDropdownHandler(
        this.$refs.BL,
        this.$refs.closeBL,
        this.dropdownStates,
        "strategyForm",
        {
          outside: false,
          trigger: false,
        }
      );
    },
    data() {
      return {
        status: '',
        validationErrors: {},
        loading: false,
        dropdownStates: {
          strategyForm: false
        },
        strategy: {
          name: ''
        },
        mt5Auth: {
          server: '',
          login: '',
          password: ''
        }
      }
    },
    computed: {
        isValid() {
            return this.strategy.name && 
                    this.mt5Auth.server && 
                    this.mt5Auth.login && 
                    this.mt5Auth.password
            },
        statusClass() {
            return {
                'bg-green-50 text-green-700': this.status.includes('Success'),
                'bg-red-50 text-red-700': this.status.includes('Error')
            }
        }
    },
    methods: {
      closeForm() {
        this.dropdownStates.strategyForm = false;
      },
      async saveConfiguration() {

        var formdata = new FormData();
        formdata.append("name", this.strategy.name);
        formdata.append("auth", JSON.stringify(this.mt5Auth) );
        formdata.append("config", JSON.stringify(this.config) );
        formdata.append("code", this.code);

        //console.log('formdata: ',formdata, this.code, this.config);

        this.loading = true;
        try {

          let result = await this.ApiService.Post('/strategies/create', formdata);
          console.log('result: ',result);
         // this.closeForm();
        } catch (error) {
          console.error('Error saving configuration:', error);
        } finally {
          this.loading = false;
        }


      }
    }
  }
  </script>
  