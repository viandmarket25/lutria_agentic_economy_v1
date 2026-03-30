<template>
  <div class=" pt-1 px-0 w-full ">

    <div v-if="selectedVault" class=" flex flex-col ">
      <!--- 
            details above funding 
            border-b  -->

      <div class="  lg:mx-0 mx-1  mt-[0px]  my-1  rounded-md   ">
        <div class="  border-theme-lux   w-full flex  items-center justify-start pl-0.5 ">


          <!--   ring-[#e4f430]  bg-[#e6f435] -->

          <div class="  border-theme-lux   w-full flex flex-col  items-start justify-start pl-0.5 ">
            <span class=" text-theme-secondary text-[12px]  ">
              <a v-if="selectedVault.roi > 1000"
                class=" relative -bottom-[1.4px] ml-0.5 lg:mt-0 min-h-4 inline-flex items-center gap-x-1 py-[1px] px-0.5 text-purple-400   rounded-md "
                href="#">
                <svg class="inline-block size-3 self-center" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
                  fill="currentColor">
                  <path fill-rule="evenodd"
                    d="M12.963 2.286a.75.75 0 0 0-1.071-.136 9.742 9.742 0 0 0-3.539 6.176 7.547 7.547 0 0 1-1.705-1.715.75.75 0 0 0-1.152-.082A9 9 0 1 0 15.68 4.534a7.46 7.46 0 0 1-2.717-2.248ZM15.75 14.25a3.75 3.75 0 1 1-7.313-1.172c.628.465 1.35.81 2.133 1a5.99 5.99 0 0 1 1.925-3.546 3.75 3.75 0 0 1 3.255 3.718Z"
                    clip-rule="evenodd" />
                </svg>
              </a> </span>
            <span class=" text-[10px] text-theme-tertiary   ">
              <div class=" ml-0 border-theme-lux  px-0 sm:px-0 px-0  lg:px-0  ">
                <div class="  flex justify-between items-center ">

                  <span class=" flex text-[22px] lg:text-[28px]  font-bold text-gray-800 dark:text-neutral-200">
                    $3,999
                    <span class=" opacity-60 ml-0.5 inline-flex   font-medium text-theme-tertiary ">
                      .03
                    </span>
                  </span>
                  <span
                    class="  relative -bottom-[3px]  flex  ml-0  lg:mt-0 h-[18px] py-0  items-center gap-x-1  px-0.5 text-green-500  rounded-md "
                    href="#">
                    <span class=" text-[13.6px] ">▲</span>

                  </span>

                </div>
              </div>
            </span>
          </div>
        </div>

      </div>
    </div>

  </div>
</template>

<script>

import Copy from '../micros/copy.vue';

export default {
  name: 'AvatarV',
  components: {

    Copy,
  },
  props: {
    callback: {
      type: Function,
      required: false,
    },
    selectedVault: {
      type: Object,
      required: false,
    }

  },
  async mounted() {
    console.log('=======???')
    this.vaults ? this.loading = false : this.loading = true;
    setTimeout(() => {
      this.loading = false;
    }, 2400)
  },
  data() {
    return {
      loading: true,
      gridCols: 'grid-cols-[360px_200px_120px_240px_180px_160px_80px]',
      headers: ['Farm', 'Description', 'ROI', 'Lockup / Locked Until', 'TVL / Cap', 'Your Balance', 'Age'],
      currentPage: 1,
      itemsPerPage: 25,
      filters: {
        search: '',
        status: 'all',
        performance: 'all',
        minTvl: '',
        maxTvl: '',
        sortBy: 'createdAt',
        sortDesc: true
      },
    };
  },
  computed: {
    hasActiveFilters() {
      return this.filters.search !== '' ||
        this.filters.status !== 'all' ||
        this.filters.performance !== 'all' ||
        this.filters.minTvl !== '' ||
        this.filters.maxTvl !== ''
    },
    filteredVaults() {
      let filtered = [...this.vaults]

      // Apply search filter
      if (this.filters.search) {
        const searchTerm = this.filters.search.toLowerCase()
        filtered = filtered.filter(vault =>
          vault.name?.toLowerCase().includes(searchTerm) ||
          vault.strategy?.toLowerCase().includes(searchTerm) ||
          vault.symbol?.toLowerCase().includes(searchTerm)
        )
      }

      // Apply status filter
      if (this.filters.status !== 'all') {
        filtered = filtered.filter(vault => vault.status === this.filters.status)
      }

      // Apply performance filter
      if (this.filters.performance !== 'all') {
        if (this.filters.performance === 'profitable') {
          filtered = filtered.filter(vault => vault.roi > 0)
        } else if (this.filters.performance === 'losing') {
          filtered = filtered.filter(vault => vault.roi < 0)
        }
      }

      // Apply TVL range filter
      if (this.filters.minTvl !== '') {
        const minTvl = parseFloat(this.filters.minTvl)
        if (!isNaN(minTvl)) {
          filtered = filtered.filter(vault => vault.tvl >= minTvl)
        }
      }
      if (this.filters.maxTvl !== '') {
        const maxTvl = parseFloat(this.filters.maxTvl)
        if (!isNaN(maxTvl)) {
          filtered = filtered.filter(vault => vault.tvl <= maxTvl)
        }
      }

      // Apply sorting
      filtered.sort((a, b) => {
        const aVal = a[this.filters.sortBy]
        const bVal = b[this.filters.sortBy]
        const modifier = this.filters.sortDesc ? -1 : 1

        if (typeof aVal === 'string') {
          return aVal.localeCompare(bVal) * modifier
        }
        return (aVal - bVal) * modifier
      })

      return filtered
    },
    paginatedVaults() {
      const start = (this.currentPage - 1) * this.itemsPerPage
      const end = start + this.itemsPerPage
      return this.filteredVaults.slice(start, end)
    },
    totalPages() {
      return Math.ceil(this.filteredVaults.length / this.itemsPerPage)
    },
    startIndex() {
      return (this.currentPage - 1) * this.itemsPerPage
    },
    endIndex() {
      return Math.min(this.startIndex + this.itemsPerPage, this.filteredVaults.length)
    },
    visiblePages() {
      const pages = []
      const total = this.totalPages
      const current = this.currentPage

      if (total <= 7) {
        for (let i = 1; i <= total; i++) {
          pages.push(i)
        }
      } else {
        if (current <= 4) {
          for (let i = 1; i <= 5; i++) {
            pages.push(i)
          }
          pages.push('...')
          pages.push(total)
        } else if (current >= total - 3) {
          pages.push(1)
          pages.push('...')
          for (let i = total - 4; i <= total; i++) {
            pages.push(i)
          }
        } else {
          pages.push(1)
          pages.push('...')
          for (let i = current - 1; i <= current + 1; i++) {
            pages.push(i)
          }
          pages.push('...')
          pages.push(total)
        }
      }

      return pages.filter(page => page !== '...' || pages.indexOf(page) === pages.lastIndexOf(page))
    }
  },
  methods: {
    formatNumber(num) {
      if (num >= 1000000) {
        return (num / 1000000).toFixed(1) + 'M';
      } else if (num >= 1000) {
        return (num / 1000).toFixed(0) + 'k';
      }
      return num.toString();
    },
    async refreshVaults() {
      this.loading = true
      try {
        await new Promise(resolve => setTimeout(resolve, 1000))
        this.$emit('refresh-vaults')
      } catch (error) {
        console.error('Error refreshing vaults:', error)
      } finally {
        this.loading = false
      }
    },
    clearAllFilters() {
      this.filters = {
        search: '',
        status: 'all',
        performance: 'all',
        minTvl: '',
        maxTvl: '',
        sortBy: 'createdAt',
        sortDesc: true
      }
      this.currentPage = 1
    },
    goToPage(page) {
      if (page >= 1 && page <= this.totalPages && page !== '...') {
        this.currentPage = page
      }
    }
  }
}
</script>

<style scoped>
.vault-animation-enter-active {
  transition: all 0.3s ease-out;
}

.vault-animation-enter-from {
  opacity: 0;
  transform: translateY(10px);
}

.vault-animation-enter-to {
  opacity: 1;
  transform: translateY(0);
}
</style>