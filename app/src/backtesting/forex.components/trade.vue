<template>
    <div class=" select-none h-screen bg-theme-primary overflow-hidden">
        <!-- Main Container -->
        <div v-if="token" class="  w-full lg:max-w-[1640px] mx-auto p-0 ">
            <!--  h-[calc(100vh-0.5rem)]  Column Grid   grid grid-cols-1 md:grid-cols-3  divide-x divide-x-theme-lux  -->
            <div class="  pt-0 px-0 w-full flex  gap-1 ">

                <div :class="` `"
                    class="  h-[calc(100vh-0.5rem)]  md:rounded-xl  lg:rounded-xl overflow-hidden w-[150px] flex-grow border-theme-lux  bg-columns  overflow-hidden flex flex-col">
                    <MarketNews />
                </div>
                <MarketDepth v-if="false" />
                <!-- Pair info Column border  md:rounded-xl  lg:rounded-xl-->
                <div v-if="token"
                    class="  h-[calc(100vh-0.5rem)]  md:rounded-xl  lg:rounded-xl overflow-hidden w-1/2 flex-grow border-theme-lux  bg-columns  overflow-hidden flex flex-col">
                    <!-- Similar structure as New Tokens but with market cap specific metrics 
                     
                    lg:border-none border-b border-theme-lux
                    -->
                    <!-- Your Position with Special Styling   border-b border-theme-lux-->
                    <div class="   flex justify-between items-center my-0.5 p-1 px-2  ">
                        <div class="flex items-center space-x-4">

                            <div>

                                <div class="flex items-center space-x-2">

                                    <span class=" text-[12px] text-theme-tertiary">{{
                                        strategy.name.substring(0, 40) }}...</span>
                                    <span class="text-[10px] text-accent">12🔥</span>
                                    <svg class=" w-3 h-3 inline-flex text-purple-500 mt-0 "
                                        xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                                        <path fill-rule="evenodd"
                                            d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z"
                                            clip-rule="evenodd" />
                                    </svg>

                                    <svg class=" ml-1 w-3 h-3 inline-flex text-green-500 mt-0 "
                                        xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                                        <path
                                            d="M7.493 18.5c-.425 0-.82-.236-.975-.632A7.48 7.48 0 0 1 6 15.125c0-1.75.599-3.358 1.602-4.634.151-.192.373-.309.6-.397.473-.183.89-.514 1.212-.924a9.042 9.042 0 0 1 2.861-2.4c.723-.384 1.35-.956 1.653-1.715a4.498 4.498 0 0 0 .322-1.672V2.75A.75.75 0 0 1 15 2a2.25 2.25 0 0 1 2.25 2.25c0 1.152-.26 2.243-.723 3.218-.266.558.107 1.282.725 1.282h3.126c1.026 0 1.945.694 2.054 1.715.045.422.068.85.068 1.285a11.95 11.95 0 0 1-2.649 7.521c-.388.482-.987.729-1.605.729H14.23c-.483 0-.964-.078-1.423-.23l-3.114-1.04a4.501 4.501 0 0 0-1.423-.23h-.777ZM2.331 10.727a11.969 11.969 0 0 0-.831 4.398 12 12 0 0 0 .52 3.507C2.28 19.482 3.105 20 3.994 20H4.9c.445 0 .72-.498.523-.898a8.963 8.963 0 0 1-.924-3.977c0-1.708.476-3.305 1.302-4.666.245-.403-.028-.959-.5-.959H4.25c-.832 0-1.612.453-1.918 1.227Z" />
                                    </svg>
                                </div>
                                <div class="flex items-center space-x-2 text-[10px]">
                                    <span class=" hidden lg:block md:block text-zinc-500">6 Days</span>
                                    <span class=" hidden lg:block md:block  text-zinc-500">•</span>
                                    <span class=" hidden lg:block md:block  text-zinc-400">56% winrate</span>


                                    <span v-if="token.metadata" class=" mt-0 text-zinc-400">

                                        <svg v-if="token.metadata.twitter"
                                            class=" bg-theme-tertiary rounded-[2px] p-0.5 w-3 h-3 inline-flex "
                                            xmlns="http://www.w3.org/2000/svg" width="1200" height="1227" fill="none"
                                            viewBox="0 0 1200 1227">
                                            <path fill="#000"
                                                d="M714.163 519.284 1160.89 0h-105.86L667.137 450.887 357.328 0H0l468.492 681.821L0 1226.37h105.866l409.625-476.152 327.181 476.152H1200L714.137 519.284h.026ZM569.165 687.828l-47.468-67.894-377.686-540.24h162.604l304.797 435.991 47.468 67.894 396.2 566.721H892.476L569.165 687.854v-.026Z" />
                                        </svg>

                                        <svg v-if="token.metadata.website"
                                            class=" bg-theme-tertiary rounded-[2px] p-0 ml-1.5 w-3 h-3 inline-flex "
                                            xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                                            <path
                                                d="M21.721 12.752a9.711 9.711 0 0 0-.945-5.003 12.754 12.754 0 0 1-4.339 2.708 18.991 18.991 0 0 1-.214 4.772 17.165 17.165 0 0 0 5.498-2.477ZM14.634 15.55a17.324 17.324 0 0 0 .332-4.647c-.952.227-1.945.347-2.966.347-1.021 0-2.014-.12-2.966-.347a17.515 17.515 0 0 0 .332 4.647 17.385 17.385 0 0 0 5.268 0ZM9.772 17.119a18.963 18.963 0 0 0 4.456 0A17.182 17.182 0 0 1 12 21.724a17.18 17.18 0 0 1-2.228-4.605ZM7.777 15.23a18.87 18.87 0 0 1-.214-4.774 12.753 12.753 0 0 1-4.34-2.708 9.711 9.711 0 0 0-.944 5.004 17.165 17.165 0 0 0 5.498 2.477ZM21.356 14.752a9.765 9.765 0 0 1-7.478 6.817 18.64 18.64 0 0 0 1.988-4.718 18.627 18.627 0 0 0 5.49-2.098ZM2.644 14.752c1.682.971 3.53 1.688 5.49 2.099a18.64 18.64 0 0 0 1.988 4.718 9.765 9.765 0 0 1-7.478-6.816ZM13.878 2.43a9.755 9.755 0 0 1 6.116 3.986 11.267 11.267 0 0 1-3.746 2.504 18.63 18.63 0 0 0-2.37-6.49ZM12 2.276a17.152 17.152 0 0 1 2.805 7.121c-.897.23-1.837.353-2.805.353-.968 0-1.908-.122-2.805-.353A17.151 17.151 0 0 1 12 2.276ZM10.122 2.43a18.629 18.629 0 0 0-2.37 6.49 11.266 11.266 0 0 1-3.746-2.504 9.754 9.754 0 0 1 6.116-3.985Z" />
                                        </svg></span>



                                </div>
                            </div>
                        </div>
                        <div class="text-right">

                            <!--@click="showExportMenu = !showExportMenu" -->
                        </div>
                    </div>

                    <div class=" bg-theme-primary h-0.5  mb-0 flex justify-between items-center   "></div>

                    <div class=" bg-columns flex-1 overflow-hidden pt-0 pb-5 ">
                        <div v-if="backtestViewing !== 'code' && false"
                            class=" px-1 w-full flex justify-between items-center my-0 ">
                            <!-- Period Navigation border border-theme-lux   tab-active-bg-lux bg-theme-secondary -->
                            <div class="flex justify-between items-center overflow-hidden rounded-lg  ">
                                <div class="flex space-x-[1px]">
                                    <button v-for="(period, index) in periodsChart" :key="index"
                                        @click="setPeriodChart(period)"
                                        class=" px-1.5 lg:px-3 py-1 text-[12px] lg:text-[13px] "
                                        :class="selectedPeriodChart === period ? '  font-semibold  text-violet-500 ' : ' text-theme-primary'">
                                        {{ period }}
                                    </button>
                                </div>
                            </div>
                        </div>

                        <ResizablePanelGroup id="handle-demo-group-1" direction="vertical" class="  border-gray-200  ">
                            <ResizablePanel :default-size="60" class=" ">
                                <!---     border-t border-theme-lux :data="" -->
                                <!-- <Chart
                                    v-if="backtestViewing !== 'code' && resultAvailable &&
                                        BACKTEST_CHART_DATA !== null && (typeof BACKTEST_CHART_DATA.candles !== 'undefined')"
                                    :trades="trades" :BACKTEST_CHART_DATA="BACKTEST_CHART_DATA"
                                    class=" pb-3 w-full h-full  mt-2 " /> -->
                                <ResizablePanelGroup id="handle-demo-group-2" direction="horizontal"
                                    class="   ">
                                    <ResizablePanel :default-size="99" class=" ">

                                    <!-----  -->
                                        <Chart
                                            v-if="backtestViewing !== 'code' && resultAvailable &&
                                                BACKTEST_CHART_DATA !== null && (typeof BACKTEST_CHART_DATA.candles !== 'undefined')"
                                            :trades="trades" :BACKTEST_CHART_DATA="BACKTEST_CHART_DATA"
                                            class=" pb-3 w-full h-full  mt-2 " />
                                    </ResizablePanel>
                                    <ResizableHandle
                                        class="w-2 mb-1 border-l-2 border-theme-lux   bg-theme-lux hover:bg-gray-200 transition-colors" />
                                    <ResizablePanel :default-size="1" class=" ">
                                        <div :class="` `"
                                            class=" ml-1 h-full  overflow-hidden  flex-grow border-theme-lux  bg-columns  overflow-hidden flex flex-col">
                                            <OrderBook />
                                        </div>
                                    </ResizablePanel>
                                </ResizablePanelGroup>
                            </ResizablePanel>
                            <!---  with-handle  
                               <div class=" bg-green-700 p-5 w-full h-full border-t border-theme-lux mt-2">
                                    <Chart class=" h-full" />
                                </div>    
                            -->
                            <ResizableHandle
                                class="h-2 mb-1 border-t-2 border-theme-lux   bg-theme-lux hover:bg-gray-200 transition-colors" />

                            <ResizablePanel v-if="backtestViewing !== 'code'" :default-size="40" class=" bg-columns ">

                                <div class="p-0.5 px-2 pt-1  border-theme-primary flex items-center justify-between">
                                    <div class="flex items-center space-x-0.5">
                                        <div class="  w-full flex justify-between items-center my-0 ">
                                            <!-- Period Navigation tab-active-bg-lux bg-theme-secondary -->
                                            <div class="flex justify-between items-center overflow-hidden rounded-lg  ">
                                                <div class="flex space-x-[1px]">
                                                    <button v-for="(period, index) in tradeViews" :key="index"
                                                        @click="setTradeView(period)"
                                                        class=" px-1.5 lg:px-2 py-1 text-[12px] lg:text-[12px] "
                                                        :class="selectedTradeView === period ? '  font-medium  text-theme-primary' : ' font-normal  text-theme-tertiary'">
                                                        {{ period }}
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <!-- <Performance class=" my-2"
                                    v-if="performance && resultAvailable && selectedTradeView == 'Performance'"
                                    :performance="performance" />
                                <BacktestResult v-if="result.statement && selectedTradeView == 'Performance'"
                                    :metrics="result.statement" /> -->

                                <History v-if="selectedTradeView == 'History'" class=" pt-2 w-full  "
                                    :trades="trades" />

                                <div class="flex-1 overflow-auto p-2">
                                    <span v-if="trades.length == 0 && false"
                                        class=" opacity-20 my-10 flex justify-center min-h-[60px] ">
                                        <span class=" flex flex-col justify-center items-center ">
                                            <svg class=" w-12 h-12 " t="1736854845930" viewBox="0 0 1024 1024"
                                                version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="1188" width="200"
                                                height="200">
                                                <path
                                                    d="M832 810.65984h-106.65984v-302.8992a2.8672 2.8672 0 0 0-5.61152-0.83968 128.04096 128.04096 0 0 1-129.26976 90.23488 132.87424 132.87424 0 0 1-121.11872-135.0656v-35.4304A298.65984 298.65984 0 0 0 170.65984 725.34016V768a170.65984 170.65984 0 0 0 170.68032 170.65984h152.69888a42.45504 42.45504 0 0 1-24.69888-38.4v-46.91968h85.31968v46.91968a42.45504 42.45504 0 0 1-24.69888 38.4h134.7584a42.45504 42.45504 0 0 1-24.71936-38.4v-46.91968h85.34016v46.91968a42.45504 42.45504 0 0 1-24.71936 38.4h131.3792a64 64 0 0 0 0-128zM554.65984 170.65984l-128 85.34016V94.16704a21.34016 21.34016 0 0 1 36.43392-15.07328l91.56608 91.56608zM640 170.65984L768 256V94.16704a21.34016 21.34016 0 0 0-36.41344-15.07328L640 170.65984z"
                                                    fill="#636363" p-id="1189"></path>
                                                <path
                                                    d="M725.34016 170.65984H426.65984v128a170.65984 170.65984 0 1 0 341.34016 0v-128h-42.65984z m-202.67008 149.34016a31.98976 31.98976 0 1 1 0-64 31.98976 31.98976 0 0 1 0 64z m159.98976 0a31.98976 31.98976 0 1 1 0-64 31.98976 31.98976 0 0 1 0 64z"
                                                    fill="#636363" p-id="1190"></path>
                                            </svg>
                                            <span class=" mt-3 text-[11px] text-theme-secondary  ">No trades
                                                found</span>
                                        </span>
                                    </span>
                                </div>

                            </ResizablePanel>
                        </ResizablePanelGroup>
                        <span v-if="false" class=" opacity-20 my-10 flex justify-center min-h-[60px] ">
                            <span class=" flex flex-col justify-center items-center ">
                                <svg class=" w-12 h-12 " t="1736854845930" viewBox="0 0 1024 1024" version="1.1"
                                    xmlns="http://www.w3.org/2000/svg" p-id="1188" width="200" height="200">
                                    <path
                                        d="M832 810.65984h-106.65984v-302.8992a2.8672 2.8672 0 0 0-5.61152-0.83968 128.04096 128.04096 0 0 1-129.26976 90.23488 132.87424 132.87424 0 0 1-121.11872-135.0656v-35.4304A298.65984 298.65984 0 0 0 170.65984 725.34016V768a170.65984 170.65984 0 0 0 170.68032 170.65984h152.69888a42.45504 42.45504 0 0 1-24.69888-38.4v-46.91968h85.31968v46.91968a42.45504 42.45504 0 0 1-24.69888 38.4h134.7584a42.45504 42.45504 0 0 1-24.71936-38.4v-46.91968h85.34016v46.91968a42.45504 42.45504 0 0 1-24.71936 38.4h131.3792a64 64 0 0 0 0-128zM554.65984 170.65984l-128 85.34016V94.16704a21.34016 21.34016 0 0 1 36.43392-15.07328l91.56608 91.56608zM640 170.65984L768 256V94.16704a21.34016 21.34016 0 0 0-36.41344-15.07328L640 170.65984z"
                                        fill="#636363" p-id="1189"></path>
                                    <path
                                        d="M725.34016 170.65984H426.65984v128a170.65984 170.65984 0 1 0 341.34016 0v-128h-42.65984z m-202.67008 149.34016a31.98976 31.98976 0 1 1 0-64 31.98976 31.98976 0 0 1 0 64z m159.98976 0a31.98976 31.98976 0 1 1 0-64 31.98976 31.98976 0 0 1 0 64z"
                                        fill="#636363" p-id="1190"></path>
                                </svg>
                                <span class=" mt-3 text-[11px] text-theme-secondary  ">No data found</span>
                            </span>
                        </span>

                    </div>
                </div>
                <!--  Trades Column bg-columns  rounded-xl -->
                <div v-if="token"
                    class=" md:rounded-xl  lg:rounded-xl bg-columns  hidden lg:block md:block  w-[280px]  flex flex-col">
                    <!--- bg-green-200  -->
                    <div
                        class=" rounded-xl  rounded-tl-xl rounded-tr-xl  bg-theme-lux2 w-full flex justify-between items-center my-0 ">
                        <!-- Period Navigation -->
                        <div
                            class="w-full px-4 py-2 flex justify-between items-center overflow-hidden  border-theme-lux  ">
                            <div class=" text-[12px] w-full flex justify-between space-x-[2px]">
                                <span class=" flex  items-center  text-theme-tertiary ">

                                    Markets <span class=" text-theme-secondary font-medium">

                                    </span></span>

                                <span class=" flex  items-center  text-zinc-400"><span
                                        class=" text-theme-secondary font-medium">
                                        <span class="text-red-500">100%</span>
                                        (
                                        1,000
                                        /
                                        1,000
                                        )</span></span>

                            </div>
                        </div>

                    </div>
                    <div class=" bg-theme-primary  h-1  mb-0 flex justify-between items-center   "></div>



                    <div class="h-[460px] bg-columns rounded-xl">
                        <Markets @select-market="selectMarket" />
                    </div>


                    <div class=" bg-theme-primary  h-1  mb-0 flex justify-between items-center   "></div>


                    <div class="w-full border-theme-lux mt-1">
                        <div class="trading-form p-2">
                            <!-- Market/Pending Order Toggle -->
                            <div class=" border border-theme-lux rounded-lg flex mb-2">
                                <button @click="orderType = 'market'"
                                    :class="orderType === 'market' ? 'tab-active-bg-lux text-theme-primary' : 'text-theme-secondary'"
                                    class="flex-1 py-1.5 rounded-l-md text-xs tab-inactive-bg-lux transition-colors">
                                    Market
                                </button>
                                <button @click="orderType = 'limit'"
                                    :class="orderType === 'limit' ? 'tab-active-bg-lux text-theme-primary' : 'text-theme-secondary'"
                                    class="flex-1 py-1.5  text-xs tab-inactive-bg-lux transition-colors">
                                    Limit
                                </button>
                                <button @click="orderType = 'stop'"
                                    :class="orderType === 'stop' ? 'tab-active-bg-lux text-theme-primary' : 'text-theme-secondary'"
                                    class="flex-1 py-1.5  text-xs tab-inactive-bg-lux transition-colors">
                                    Stop
                                </button>
                                <button @click="orderType = 'stop-limit'"
                                    :class="orderType === 'stop-limit' ? 'tab-active-bg-lux text-theme-primary' : 'text-theme-secondary'"
                                    class="flex-1 py-1.5 rounded-r-md text-xs tab-inactive-bg-lux transition-colors">
                                    Stop limit
                                </button>
                            </div>

                            <!-- Volume Input -->
                            <div class="mb-2">
                                <div class="relative">
                                    <span class="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-theme-secondary">
                                        Volume
                                    </span>
                                    <input v-model="volume" type="number" step="0.01"
                                        class="w-full p-1.5 pr-10 pl-16 text-[13px] rounded-lg bg-theme-tertiary border border-theme-lux text-theme-primary focus:outline-none focus:ring-1 focus:ring-accent"
                                        placeholder="0.01">
                                    <span
                                        class="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-theme-secondary">
                                        Lots
                                    </span>
                                </div>
                            </div>

                            <!-- Preset Lot Sizes -->
                            <div class="flex flex-wrap gap-1 mb-2">
                                <button v-for="lot in lotSizes" :key="lot" @click="volume = lot"
                                    class="py-1 px-2 bg-theme-tertiary text-theme-primary text-xs hover:bg-theme-lux transition-colors rounded-md">
                                    {{ lot }}
                                </button>
                            </div>

                            <!-- Stop Loss & Take Profit -->
                            <div class="grid grid-cols-2 gap-2 mb-2">
                                <div class="relative">
                                    <input v-model="stopLoss" type="number"
                                        class="w-full p-1.5 text-[11px] rounded-lg bg-theme-tertiary border border-theme-lux text-theme-primary focus:outline-none focus:ring-1 focus:ring-accent"
                                        placeholder="Stop Loss">
                                    <span
                                        class="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-theme-secondary">pips</span>
                                </div>
                                <div class="relative">
                                    <input v-model="takeProfit" type="number"
                                        class="w-full p-1.5 text-[11px] rounded-lg bg-theme-tertiary border border-theme-lux text-theme-primary focus:outline-none focus:ring-1 focus:ring-accent"
                                        placeholder="Take Profit">
                                    <span
                                        class="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-theme-secondary">pips</span>
                                </div>
                            </div>

                            <!-- Buy/Sell Buttons Row -->
                            <div class="grid grid-cols-2 gap-2 mb-2">
                                <button @click="executeMT5Trade('buy')"
                                    class="w-full py-1 px-4 bg-green-600 hover:bg-green-700 text-white text-[13px] font-medium rounded-lg transition-all duration-200 hover:shadow-lg">
                                    Buy 
                                    <svg  
                                    class=" w-3 h-3 inline-flex -mt-1 ml-[12px]"  xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" >
  <path fill-rule="evenodd" d="M8.25 3.75H19.5a.75.75 0 0 1 .75.75v11.25a.75.75 0 0 1-1.5 0V6.31L5.03 20.03a.75.75 0 0 1-1.06-1.06L17.69 5.25H8.25a.75.75 0 0 1 0-1.5Z" clip-rule="evenodd" />
</svg>

                                </button>
                                <button @click="executeMT5Trade('sell')"
                                    class="w-full py-1 px-4 bg-red-400 hover:bg-red-500 text-white text-[13px] font-medium rounded-lg transition-all duration-200 hover:shadow-lg">
                                    Sell
                                    <svg 
                                    class=" w-3 h-3 inline-flex -mt-1 ml-[12px]"
                                    xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" >
  <path fill-rule="evenodd" d="M3.97 3.97a.75.75 0 0 1 1.06 0l13.72 13.72V8.25a.75.75 0 0 1 1.5 0V19.5a.75.75 0 0 1-.75.75H8.25a.75.75 0 0 1 0-1.5h9.44L3.97 5.03a.75.75 0 0 1 0-1.06Z" clip-rule="evenodd" />
</svg>

                                </button>
                            </div>



                            <!-- Trade Info -->
                            <div class="mt-2 px-1 flex justify-between text-[11px] text-theme-secondary">
                                <span>Spread: {{ spread }} pips</span>
                                <span>Margin: ${{ calculateMargin() }}</span>
                            </div>
                        </div>
                    </div>

                    <div class=" h-[210px] bg-columns rounded-xl  ">
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>

import CodeEditor from "@/backtesting/forex.components/code-editor.vue"
import BacktestsList from "@/backtesting/forex.components/backtests-list.vue"
import BacktestLogs from "@/backtesting/forex.components/backtest-logs.vue"
import Marker from '@/lib/marker';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import {
    ResizableHandle,
    ResizablePanel,
    ResizablePanelGroup,
} from '@/components/ui/resizable'
import Dropdown from "@/backtesting/vstrat.components/dropdown.vue";
import CRangePicker from "@/backtesting/vstrat.components/custom-date-range-picker.vue"
import Performance from "@/backtesting/vstrat.charts/performance.vue"
import BacktestResult from "@/backtesting/vstrat.components/backtest-result.vue";
import { useMintStore } from '@/stores/mint';
import Chart from "@/backtesting/forex.components/chart.trade.vue"
import History from "@/backtesting/forex.components/history.vue"
import Copy from "@/backtesting/vstrat.components/copy.vue"
import Markets from "./markets.vue"
import OrderBook from "./order-book.vue"
import MarketDepth from "./market-depth.vue"
import MarketNews from "./market-news.vue"

export default {
    watch: {
        '$route': function (newRoute, oldRoute) {
            if (newRoute.params.mint !== oldRoute.params.mint) {
                setTimeout(async () => {
                    console.log('Route parameter changed:', newRoute.params.mint);
                    // this.updateView( newRoute.params.mint )
                    this.loadMint(newRoute.params.mint);
                }, 50)
            }
        },
    },
    props: {
        tokenx: {
            type: Object,
            required: false,
        }
    },
    components: {
        MarketNews,
        MarketDepth,
        CodeEditor,
        BacktestsList,
        BacktestLogs,
        Accordion, AccordionContent, AccordionItem, AccordionTrigger,
        Dropdown, CRangePicker,
        ResizableHandle,
        ResizablePanel,
        ResizablePanelGroup,
        BacktestResult,
        Performance,
        Chart,
        Copy,
        History,
        Markets,
        OrderBook,

    },
    data() {
        return {

            BACKTEST_CHART_DATA: [],
            timeframes: ["D1", "H4", "H1", "M30", "M15", "M5", "M1"],
            symbols: ["BTCUSD", "XAUUSD", "ETHUSD", "LTCUSD", "LINKUSD", "XRPUSD"],
            backtest: {},
            config: {
                symbol: "BTCUSD",
                timeframe: "M15",
                initialBalance: 1000,
                minimumVolume: 0.05,
                trendTradingEnabled: true,
                startDate: "2024-10-01T00:00:00",
                endDate: "2024-10-12T00:00:00",
                maxOpenTrades: 3,
                maxDrawdown: 60,
                advanced: {
                    maxDailyDrawdown: 5,
                    profitTarget: 10,
                    newsDistance: 155,
                }
            },
            mint: '',
            mintStore: useMintStore(),
            strategy: {
                icon: 'https://example.com/icon1.png',
                mint: '6F6DqpkB9yp5fbKCCqPWCgXRxxDL2zbugEmfE9XxcrXq',
                symbol: 'High rewarrd day trader',
                metadata: {
                    website: 'm',
                    twitter: 'm',
                },
                name: 'High rewarrd day trader',
                marketCapSol: 27.958993476234856,
                marketCapUsd: 0,
                liquidity: 100000,
                liquidityUsd: 555,
                holders: 1500,
                price: 1.23,
                priceChange: 5,
                signature: '',
                initialBuy: 0,
                solAmount: 0,
                timestamp: 1738692756712
            },
            token: {
                icon: 'https://example.com/icon1.png',
                mint: '6F6DqpkB9yp5fbKCCqPWCgXRxxDL2zbugEmfE9XxcrXq',
                symbol: 'BTCUSDT',
                metadata: {
                    website: 'm',
                    twitter: 'm',
                },
                name: 'BTC USDT',
                marketCapSol: 27.958993476234856,
                marketCapUsd: 0,
                liquidity: 100000,
                liquidityUsd: 555,
                holders: 1500,
                price: 1.23,
                priceChange: 5,
                signature: '',
                initialBuy: 0,
                solAmount: 0,
                timestamp: 1738692756712
            },

            tradeType: 'buy',
            logsViewing: 'logs',
            backtestViewing: 'backtesting',
            tradeAmount: '',
            slippage: 1,
            presets: {

                buy: [0.01, 0.1, 0.5, 1, 2, 5, 10],
                sell: [10, 25, 50, 80, 100],
            },

            resultAvailable: false,
            result: {},
            performance: {},
            slippagePresets: [0.5, 1, 2, 3],
            selectedPeriodPx: '1m',
            selectedTradeView: 'Performance',
            selectedPeriodChart: '1m',
            periodsChart: ["1s", "15s", "1m", "5m", "15m", "30m", "1h", "4h", "12h", "1D"],
            periods: ["1m", "5m", "1h", "6h", "24h"],
            tradeViews: ["Positions", "History", "Ai Insights"],
            sortBy: 'mcap',
            newTokens: [
                {
                    icon: 'https://example.com/icon1.png',
                    mint: '6F6DqpkB9yp5fbKCCqPWCgXRxxDL2zbugEmfE9XxcrXq',
                    symbol: 'COINAI',
                    name: 'CoinArt',
                    marketCapSol: 27.958993476234856,
                    liquidity: 100000,
                    holders: 1500,
                    price: 1.23,
                    priceChange: 5,
                    signature: '',
                    initialBuy: 0,
                    solAmount: 0,
                    timestamp: 1738692756712
                },

            ],
            marketCapTokens: [], // Populate this with realistic data as needed
            trades: [], // Populate this with realistic data as needed
            mints: {},
            volume: 0.01,
            lotSizes: [0.01, 0.05, 0.1, 0.5, 1.0],
            stopLoss: null,
            takeProfit: null,
            orderType: 'market',
            spread: 1.2,
            searchMarket: '',
            selectedMarketType: 'all',
            marketTypes: ['all', 'forex', 'crypto', 'indices', 'commodities'],
            markets: [
                { symbol: 'EUR/USD', type: 'forex', price: '1.0932', bid: '1.0930', ask: '1.0934', change: 0.12, spread: 2 },
                { symbol: 'GBP/USD', type: 'forex', price: '1.2645', bid: '1.2643', ask: '1.2647', change: -0.08, spread: 2 },
                { symbol: 'USD/JPY', type: 'forex', price: '148.12', bid: '148.10', ask: '148.14', change: 0.25, spread: 4 },
                { symbol: 'BTC/USD', type: 'crypto', price: '52145', bid: '52140', ask: '52150', change: 1.45, spread: 10 },
                { symbol: 'ETH/USD', type: 'crypto', price: '3245', bid: '3244', ask: '3246', change: 2.1, spread: 2 },
                { symbol: 'XAU/USD', type: 'commodities', price: '2024.50', bid: '2024.45', ask: '2024.55', change: -0.32, spread: 10 },
                { symbol: 'US30', type: 'indices', price: '38892', bid: '38890', ask: '38894', change: 0.75, spread: 4 },
                { symbol: 'NAS100', type: 'indices', price: '17892', bid: '17890', ask: '17894', change: 1.2, spread: 4 },
            ],
        };
    },
    computed: {
        filteredMarkets() {
            return this.markets.filter(market => {
                const matchesSearch = market.symbol.toLowerCase().includes(this.searchMarket.toLowerCase());
                const matchesType = this.selectedMarketType === 'all' || market.type === this.selectedMarketType;
                return matchesSearch && matchesType;
            });
        }
    },
    methods: {

        async prepareLiveChart(){
            //this.QSignal.subscribe('backtest_complete', async (data) => {
            this.resultAvailable = false;
            const go = await new Promise((resolve, reject) => {
                setTimeout(() => {
                    resolve(0);
                }, 300);
            });
            // const trades = data.data.history;
            // // finalBalance
            // const config = data.data.config;
            // this.performance = {
            //     trades: data.data.history,
            //     balance: data.data.statement.finalBalance,
            //     initialBalance: data.data.statement.initialBalance,

            // }

            // this.resultAvailable = true;
            // this.result['statement'] = data.data.statement;
            // this.trades = trades.map((trade) => {
            //     const result = {
            //         ...trade,
            //         symbol: 'BTC/USDT',
            //         signature: '',
            //         type: trade.type == 'ORDER_TYPE_BUY' ? 'buy' : 'sell',
            //         price: 9,
            //         amount: trade.profit,
            //     }
            //     return result;
            // })
            this.resultAvailable = true;
            this.trades =[]
            //console.log(this.trades, data, this.result)
            this.BACKTEST_CHART_DATA = {}
            this.BACKTEST_CHART_DATA['trades'] = this.trades;
            this.BACKTEST_CHART_DATA['data'] = [] //data.data;
            this.BACKTEST_CHART_DATA['candles'] = [] 
            
            // data.data.candles.map((candle) => {
            //     candle.time = candle.time / 1000;
            //     return candle;
            // })
            //console.log(this.trades, data, this.result)
            console.log('BACKTEST_CHART_DATA: ', this.BACKTEST_CHART_DATA)
        //})


        },
        async loadMint(mint) {
            this.mint = mint;  //this.$route.params.mint 
            this.token = await this.mintStore.getTokenByMint(this.mint);
        },
        formatMarketCap(value) {
            if (value >= 1_000_000_000) {
                return (value / 1_000_000_000).toFixed(1).replace(/\.0$/, '') + 'B';
            } else if (value >= 1_000_000) {
                return (value / 1_000_000).toFixed(1).replace(/\.0$/, '') + 'M';
            } else if (value >= 1_000) {
                return (value / 1_000).toFixed(1).replace(/\.0$/, '') + 'K';
            } else {
                return value.toString(); // Less than 1K, return as is
            }
        },
        executeTrade() {
            if (!this.tradeAmount) {
                // Show error or notification
                return;
            }
            console.log(`Executing ${this.tradeType} trade for ${this.tradeAmount} SOL with ${this.slippage}% slippage`);
        },
        calculateOutput() {
            // Implement your token output calculation
            return (this.tradeAmount * 1000).toFixed(2);
        },
        calculateImpact() {
            // Implement your price impact calculation
            return '0.05';
        },
        setPeriodChart(period) {
            this.selectedPeriodChart = period;
        },
        setPeriodPx(period) {
            this.selectedPeriodPx = period;
        },
        setTradeView(period) {
            this.selectedTradeView = period;
        },
        shortenAddress(address) {
            return `${address.slice(0, 4)}...${address.slice(-4)}`;
        },
        formatNumber(num) {
            return new Intl.NumberFormat('en-US', {
                notation: 'compact',
                maximumFractionDigits: 2
            }).format(num);
        },
        formatTimeAgo(timestamp) {
            const minutes = Math.floor((Date.now() - timestamp) / 60000);
            return `${minutes}m ago`;
        },

        startBacktest() {
            // if (!this.isFormValid) return
            // Convert dates to milliseconds for API
            // const formData = {
            //     ...this.config,
            //     startDate: new Date(this.config.startDate).getTime(),
            //     endDate: new Date(this.config.endDate).getTime()
            // }
            // Emit event with form data
            //this.$emit('start-backtest', formData)
            console.log(this.config)
            this.config.startDate = new Date(this.config.startDate) //.getTime()
            this.config.endDate = new Date(this.config.endDate) //.getTime()
            this.QSignal.publish({
                topic: 'backtest/run',
                data: {
                    text: '🔻 ea signals',
                    config: JSON.stringify(this.config),
                },
            });
        },
        // Add more methods as needed
        executeMT5Trade(type) {
            const trade = {
                symbol: this.token.symbol,
                type: type,
                volume: this.volume,
                stopLoss: this.stopLoss,
                takeProfit: this.takeProfit,
                orderType: this.orderType
            }
            console.log('Executing MT5 trade:', trade)
            // Emit trade execution event
            this.$emit('execute-mt5-trade', trade)
        },
        calculateMargin() {
            // Implement margin calculation based on your broker's requirements
            return (this.volume * 1000).toFixed(2)
        }
    },
    async mounted() {
        // Fetch data for marketCapTokens and trades if needed
        this.mint = this.$route.params.mint
        // this.token = await this.mintStore.getTokenByMint( this.mint );
        const storedTokens = this.mintStore.tokens;
        for (let i = 0; i < storedTokens.length; i++) {
            this.newTokens.push(storedTokens[i])
        }
        this.emitter.on('date-updated', (data) => {
            console.log('date-updated', data)
            const d1 = new Date(data.startDate);
            this.config.startDate = d1.toISOString().split('.')[0] + 'Z';
            const d2 = new Date(data.endDate);
            this.config.endDate = d2.toISOString().split('.')[0] + 'Z';
        });
        // console.log(' this.token ', this.token)

        this.prepareLiveChart();


        this.QSignal.subscribe('backtest_complete', async (data) => {
            this.resultAvailable = false;
            const go = await new Promise((resolve, reject) => {
                setTimeout(() => {
                    resolve(0);
                }, 300);
    
            });
            const trades = data.data.history;
            // finalBalance
            const config = data.data.config;
            this.performance = {
                trades: data.data.history,
                balance: data.data.statement.finalBalance,
                initialBalance: data.data.statement.initialBalance,

            }
            this.resultAvailable = true;
            //this.result = data.data.statement;
            this.result['statement'] = data.data.statement;
            this.trades = trades.map((trade) => {
                const result = {
                    ...trade,
                    symbol: 'BTC/USDT',
                    signature: '',
                    type: trade.type == 'ORDER_TYPE_BUY' ? 'buy' : 'sell',
                    price: 9,
                    amount: trade.profit,
                }
                return result;
            })
            console.log(this.trades, data, this.result)
            this.BACKTEST_CHART_DATA = {}
            this.BACKTEST_CHART_DATA['trades'] = this.trades;
            this.BACKTEST_CHART_DATA['data'] = data.data;
            this.BACKTEST_CHART_DATA['candles'] = data.data.candles.map((candle) => {
                candle.time = candle.time / 1000;
                return candle;
            })
            //console.log(this.trades, data, this.result)
            console.log('BACKTEST_CHART_DATA: ', this.BACKTEST_CHART_DATA)
        })

        setTimeout(()=>{
          //  this.startBacktest();
        }, 1000)
        
    }
};
</script>

<style scoped>
input[type=number]::-webkit-inner-spin-button,
input[type=number]::-webkit-outer-spin-button {
    -webkit-appearance: none;
    -moz-appearance: none;
    appearance: none;
    margin: 0;
}



/* Add your theme classes here */
</style>