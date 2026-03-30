<template>
    <div class="relative flex ">
    
             <!-- Favorite bar (short codes, no star) -->
        <div class="w-full flex justify-start items-center ">
            <div class="flex space-x-[2px]">
                <button
                    v-for="tf in favoriteBarTimeframes"
                    :key="'favbar-'+tf.value"
                    @click="selectTimeframe(tf)"
                    class="rounded-[4px] px-1.5 lg:px-2 py-[6px] text-[12px] lg:text-[13px]"
                    :class="selectedTimeframe === tf.value ? 'border-theme-lux bg-theme-tertiary font-medium text-theme-primary' : 'text-theme-tertiary'"
                >
                    {{ tf.value }}
                </button>
            </div>
        </div>
                           
        <!-- Dropdown trigger -->
        <div ref="DRPTFR" :class="parentObject.dropdownComponent ? `z-50` : ``" class="w-full dropdown relative z-40">
            <span tabindex="0" role="button" id="mm" ref="closeDRPTFR" type="button"
                class="w-full cursor-pointer px-0 inline-flex items-center gap-x-2 text-xs font-medium rounded-lg text-gray-800 disabled:opacity-50 disabled:pointer-events-none"
      >
      
                <span class="relative -bottom-[3px] flex flex-grow">

                 
   
                    <span class="font-medium min-w-[70px] max-w-[220px] cursor-pointer px-0.5 text-[12px] text-theme-secondary focus:outline-none focus:ring-1 focus:ring-accent flex justify-start items-center">
                        <span class="ml-1 hover:bg-theme-tertiary w-[20px] text-[12px] font-semibold text-theme-tertiary ">
                          
                                <svg class=" w-4 h-4 mt-[3.6px]  " xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" >
  <path stroke-linecap="round" stroke-linejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
</svg>

                          
                  
                        </span>
                    </span>
                </span>
            </span>
            <!-- Dropdown menu  border -->
            <div tabindex="0" v-if="parentObject.dropdownComponent" class="absolute z-50 w-[220px] -mt-[30px]">
                <div class="bg-columns border border-theme-layout rounded-[4.4px] shadow-md py-2 h-screen overflow-y-auto">
                    <template v-for="(group, groupKey) in groupedTimeframes" :key="groupKey">
                        <div :class=" groupKey!=='Minutes'?'border-t border-theme-lux':'' " class="  px-3 pt-2 pb-2 opacity-70 text-[10px] text-theme-tertiary font-normal uppercase tracking-wide">
                            {{ groupKey }}
                        </div>
                        <div v-for="tf in group" :key="tf.value"
                            class="flex items-center justify-between px-3 py-2 cursor-pointer group"
                            :class="selectedTimeframe === tf.value ? 'bg-action-button text-action-button  ' : ' text-theme-secondary hover:bg-theme-hover  '"
                            @click="selectTimeframe(tf)">
                            <span class="  text-[12px]">{{ tf.full }}</span>
                            <button
                                class="ml-2 opacity-90"
                                @click.stop="toggleFavorite(tf.value)"
                                :class="{
                                    'invisible group-hover:visible': !isFavorite(tf.value),
                                    'visible': isFavorite(tf.value)
                                }"
                            >
                                <svg v-if="isFavorite(tf.value)" class="w-4 h-4 text-red-400" fill="currentColor" viewBox="0 0 20 20">
                                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.175c.969 0 1.371 1.24.588 1.81l-3.38 2.455a1 1 0 00-.364 1.118l1.287 3.966c.3.921-.755 1.688-1.54 1.118l-3.38-2.455a1 1 0 00-1.176 0l-3.38 2.455c-.784.57-1.838-.197-1.539-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.05 9.394c-.783-.57-.38-1.81.588-1.81h4.175a1 1 0 00.95-.69l1.286-3.967z"/>
                                </svg>
                                <svg v-else class="w-4 h-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 20 20">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
                                        d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.175c.969 0 1.371 1.24.588 1.81l-3.38 2.455a1 1 0 00-.364 1.118l1.287 3.966c.3.921-.755 1.688-1.54 1.118l-3.38-2.455a1 1 0 00-1.176 0l-3.38 2.455c-.784.57-1.838-.197-1.539-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.05 9.394c-.783-.57-.38-1.81.588-1.81h4.175a1 1 0 00.95-.69l1.286-3.967z"/>
                                </svg>
                            </button>
                        </div>
                    </template>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
const TIMEFRAMES = [
    { value: "1m", full: "1 Minute", group: "Minutes" },
    { value: "2m", full: "2 Minutes", group: "Minutes" },
    { value: "5m", full: "5 Minutes", group: "Minutes" },
    { value: "15m", full: "15 Minutes", group: "Minutes" },
    { value: "30m", full: "30 Minutes", group: "Minutes" },
    { value: "1h", full: "1 Hour", group: "Hours" },
    { value: "4h", full: "4 Hours", group: "Hours" },
    { value: "12h", full: "12 Hours", group: "Hours" },
    { value: "1d", full: "1 Day", group: "Days" },
    { value: "1w", full: "1 Week", group: "Weeks" },
    { value: "1mo", full: "1 Month", group: "Months" }
];

export default {
    props: {
        callback: {
            type: Function,
            required: false
        },
        value: {
            type: String,
            required: false,
            default: "1m"
        }
    },
    data() {
        return {
            parentObject: {
                dropdownComponent: false
            },
            favoriteTimeframes: [],
            selectedTimeframe: this.value || "1m"
        };
    },
    computed: {
        groupedTimeframes() {
            // Group timeframes by group property
            const groups = {};
            for (const tf of TIMEFRAMES) {
                if (!groups[tf.group]) groups[tf.group] = [];
                groups[tf.group].push(tf);
            }
            return groups;
        },
        favoriteBarTimeframes() {
            // Show favorited timeframes, or first 5 as default
            const favs = TIMEFRAMES.filter(tf => this.favoriteTimeframes.includes(tf.value));
            if (favs.length > 0) return favs;
            return TIMEFRAMES.slice(0, 5);
        }
    },
    methods: {
        getFullName(val) {
            const tf = TIMEFRAMES.find(t => t.value === val);
            return tf ? tf.full : val;
        },
        isFavorite(val) {
            return this.favoriteTimeframes.includes(val);
        },
        toggleFavorite(val) {
            if (this.isFavorite(val)) {
                this.favoriteTimeframes = this.favoriteTimeframes.filter(f => f !== val);
            } else {
                this.favoriteTimeframes.push(val);
            }
            localStorage.setItem("favoriteTimeframes", JSON.stringify(this.favoriteTimeframes));
        },
        selectTimeframe(tf) {
            this.selectedTimeframe = tf.value;
            // If not in favorites, add to end
            if (!this.isFavorite(tf.value)) {
                this.favoriteTimeframes.push(tf.value);
                localStorage.setItem("favoriteTimeframes", JSON.stringify(this.favoriteTimeframes));
            }
            this.parentObject.dropdownComponent = false;
            if (this.callback) this.callback(tf.value);
            this.$emit('input', tf.value);
        },
        loadFavorites() {
            try {
                const favs = JSON.parse(localStorage.getItem("favoriteTimeframes"));
                if (Array.isArray(favs)) {
                    this.favoriteTimeframes = favs;
                }
            } catch (e) {}
        }
    },
    mounted() {
        this.loadFavorites();
        this.GlobalDropdownHandler(
            this.$refs.DRPTFR,
            this.$refs.closeDRPTFR,
            this.parentObject,
            "dropdownComponent",
            {
                outside: true,
                trigger: true,
            }
        );
    }
};
</script>

<style scoped>
/* ...existing code... */
</style>