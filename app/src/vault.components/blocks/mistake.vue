     <div :class="`rounded-${STYLE_CONFIG.rounded}`"
                                        class="  shadow-xl -mb-[10px] mx-auto h-[46px]  w-full   bg-columns ">
                                        <div class="  py-1 lg:px-1 py-0.5 ">
                                            <div
                                                class=" border-theme-layout  rounded flex items-center justify-between">
                                                <div
                                                    class=" mb-2 border rounded-lg border-theme-layout px-1 py-1 h-[33px] text-theme-tertiary flex items-center space-x-0.5   ">
                                                    <!-- <button v-for="type in vaultTypes" :key="type.value" type="button"
                                                        @click="form.vaultType = type.value" :class="[

                                                            form.vaultType === type.value
                                                                ? ' border-theme-layout border bg-theme-tertiary  text-theme-primary font-semibold'
                                                                : 'bg-columns text-theme-primary border border-theme-layout hover:bg-theme-hover hover:shadow-md'
                                                        ]" :title="getVaultTypeDescription(type.value)">
                                                        <span class="relative z-10">{{ type.name }}</span>
                                                        <div v-if="form.vaultType === type.value"
                                                            class="absolute inset-0 bg-white opacity-20 "></div>
                                                    </button> -->

                                                    <button v-for="type in vaultTypes" :key="type.value"
                                                        @click="vaultTradeType = 'performance'"
                                                        :class="vaultTradeType === 'performance' ? ' border-theme-layout border bg-theme-tertiary  text-theme-primary font-semibold' : ' hover:text-theme-primary'"
                                                        class="px-3 py-1 text-[11px] font-medium rounded-lg transition-all duration-200">
                                                        {{ type.name }}
                                                    </button>

                                                    <!-- <button @click="vaultTradeType = 'performance'"
                                                        :class="vaultTradeType === 'performance' ? ' border-theme-layout border bg-theme-tertiary  text-theme-primary font-semibold' : ' hover:text-theme-primary'"
                                                        class="px-3 py-1 text-[11px] font-medium rounded-lg transition-all duration-200">
                                                        Sniper
                                                    </button>
                                                    <button @click="vaultTradeType = 'pnl-calendar'"
                                                        :class="vaultTradeType === 'pnl-calendar' ? ' border-theme-layout border bg-theme-tertiary  text-theme-primary font-semibold' : ' hover:text-theme-primary'"
                                                        class="px-3 py-1 text-[11px] font-medium rounded-lg transition-all duration-200">
                                                        Perps
                                                    </button> -->


                                                </div>
                                            </div>
                                        </div>
                                    </div>
