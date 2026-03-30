<template>
    <div class=" bg-layout p-0 select-none  overflow-hidden">

        <!-- Main Container -->
        <div v-if="token" class=" h-[calc(100vh-0.8rem)]   w-full lg:max-w-[1640px] mx-auto p-0 ">
            <!--  h-[calc(100vh-0.5rem)]  Column Grid   grid grid-cols-1 md:grid-cols-3  divide-x divide-x-theme-lux  -->
            <div class="border-t border-theme-lux pt-0 px-0 w-full flex flex-col gap-1 ">

                <div v-if="token"
                    class=" h-screen overflow-hidden flex-grow border-theme-lux    overflow-hidden flex flex-col">
                    <!-- Similar structure as New Tokens but with market cap specific metrics   
                            lg:border-none border-b border-theme-lux
                            -->
                    <div class=" p-0 bg-layout border-theme-layout flex   w-full ">
                        <!--  space-x-[1.2px] -->
                        <ResizablePanelGroup id="handle-demo-group-control-area" direction="horizontal"
                            class="   h-full w-full  ">


                            <ResizableHandle
                                class=" z-1 w-[1px] mb-1 border-l border-theme-primary   bg-theme-lux2  " />

                            <ResizablePanel :default-size="100"
                                class=" resize-panel z-1 w-full  h-screen overflow-y-scroll ">
                                <div class="  z-1  pt-[1px]  py-0   flex flex-col h-full ">

                                    <div v-if="(!toggletabs[4].visible)"
                                        class="  h-[26px] border-b border-theme-layout bg-layout ml-0 flex justify-between   w-full   mt-0 ">

                                        <div class="  flex justify-start ">
                                            <div v-if="config.ui.showBacktestPlot"
                                                class=" w-[200px] trading-form  pl-0 ">
                                                <!-- Buy/Sell Toggle   border border-theme-lux border-b border-theme-lux  -->

                                                <!--- 

                                                        bg-theme-secondary
                                                        
                                                        tab-active-bg-lux 
                                                        
                                                        font-semibold

                                                        rounded-md

                                                        rounded-tl rounded-tr
                                                        -->
                                                <div class=" h-full flex  px-0  mb-0 max-w-[400px]">
                                                    <button @click="backtestViewing = 'backtesting'"
                                                        :class="backtestViewing === 'backtesting' ? '   bg-vs-code-tab  text-theme-primary  ' : 'text-theme-tertiary '"
                                                        class=" w-1/2 py-0.5 px-1.5  text-xs font-medium transition-all duration-200">

                                                        <svg class=" relative -top-[1px] w-3 h-3 inline-flex "
                                                            xmlns="http://www.w3.org/2000/svg" fill="none"
                                                            viewBox="0 0 24 24" stroke-width="1.5"
                                                            stroke="currentColor">
                                                            <path stroke-linecap="round" stroke-linejoin="round"
                                                                d="M12 12.75c1.148 0 2.278.08 3.383.237 1.037.146 1.866.966 1.866 2.013 0 3.728-2.35 6.75-5.25 6.75S6.75 18.728 6.75 15c0-1.046.83-1.867 1.866-2.013A24.204 24.204 0 0 1 12 12.75Zm0 0c2.883 0 5.647.508 8.207 1.44a23.91 23.91 0 0 1-1.152 6.06M12 12.75c-2.883 0-5.647.508-8.208 1.44.125 2.104.52 4.136 1.153 6.06M12 12.75a2.25 2.25 0 0 0 2.248-2.354M12 12.75a2.25 2.25 0 0 1-2.248-2.354M12 8.25c.995 0 1.971-.08 2.922-.236.403-.066.74-.358.795-.762a3.778 3.778 0 0 0-.399-2.25M12 8.25c-.995 0-1.97-.08-2.922-.236-.402-.066-.74-.358-.795-.762a3.734 3.734 0 0 1 .4-2.253M12 8.25a2.25 2.25 0 0 0-2.248 2.146M12 8.25a2.25 2.25 0 0 1 2.248 2.146M8.683 5a6.032 6.032 0 0 1-1.155-1.002c.07-.63.27-1.222.574-1.747m.581 2.749A3.75 3.75 0 0 1 15.318 5m0 0c.427-.283.815-.62 1.155-.999a4.471 4.471 0 0 0-.575-1.752M4.921 6a24.048 24.048 0 0 0-.392 3.314c1.668.546 3.416.914 5.223 1.082M19.08 6c.205 1.08.337 2.187.392 3.314a23.882 23.882 0 0 1-5.223 1.082" />
                                                        </svg>
                                                        Backtesting
                                                    </button>
                                                    <!-- font-semibold  -->
                                                    <button @click="backtestViewing = 'code'"
                                                        :class="backtestViewing === 'code' ? '  bg-vs-code-tab text-theme-primary  ' : 'text-theme-tertiary '"
                                                        class="  py-0.5 px-1.5  text-xs font-medium transition-all duration-200">

                                                        <svg class=" text-theme-tertiary relative -top-[1.0px] w-3 h-3 inline-flex  "
                                                            xmlns="http://www.w3.org/2000/svg" width="24" height="24"
                                                            viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                                            stroke-width="2" stroke-linecap="round"
                                                            stroke-linejoin="round">
                                                            <rect width="8" height="8" x="3" y="3" rx="2" />
                                                            <path d="M7 11v4a2 2 0 0 0 2 2h4" />
                                                            <rect width="8" height="8" x="13" y="13" rx="2" />
                                                        </svg>
                                                        <!---              {{ algos[selectedDropdowns.algos].name? ui.shortenText( algos[selectedDropdowns.algos].name, 60):''  }} 
                                                                -->
                                                        strategy.js
                                                    </button>
                                                </div>
                                            </div>
                                            <div
                                                class=" h-[24px]  border-theme-lux rounded-lg  flex justify-between items-center my-0 p-0 px-2 mr-0.5 ">
                                                <div class="flex items-center  space-x-1.5">
                                                    <div>
                                                        <div class=" flex items-center space-x-1 ">
                                                            <!--- algos {{  algos.length  }} - {{ selectedAlgo.name }}  -->
                                                            <div class=" relative -top-[2px] ">
                                                                <AlgosDropdown v-if="algos.length > 0"
                                                                    :callback="onAlgoSelection" :dropdown="{
                                                                        title: '',
                                                                        selected: selectedDropdowns.algos,
                                                                        useSearch: true,
                                                                        list: algos.map((algo) => {
                                                                            return {
                                                                                ...algo,
                                                                                icon: ``,
                                                                                name: algo.name,
                                                                                totalTrades: 4,
                                                                            }
                                                                        }),
                                                                    }" />
                                                            </div>

                                                            <!---    
                                                                <span class="text-[10px] text-theme-primary ">12% ROI /
                                                                    234 TX </span>
                                                                <div class="flex items-center space-x-2 text-[10px]">
                                                                    <span
                                                                        class="lg:block md:block  text-theme-secondary ">56%
                                                                        WR</span>
                                                                </div>
                                                                -->

                                                            <!---     :roi="roi" :tx="tx" :wr="wr" -->
                                                            <BacktestResultIndicator v-if="resultAvailable"
                                                                :roi="lastBacktestStatement.roi"
                                                                :tx="lastBacktestStatement.tx"
                                                                :wr="lastBacktestStatement.wr"
                                                                :dd="lastBacktestStatement.dd" />
                                                        </div>
                                                    </div>

                                                    <div class=" flex ">
                                                        <div
                                                            class=" min-w-[40px]  px-1.5 flex items-center justify-between h-[22px] border-l border-theme-lux ">
                                                            <span v-if="false"
                                                                class=" cursor-pointer text-[11px] font-medium text-theme-tertiary ">
                                                                Modified | <span
                                                                    class=" font-normal text-theme-tertiary  ">2
                                                                    mins ago,
                                                                    9:00
                                                                    AM</span>
                                                            </span>

                                                            <span v-if="isProcessing"
                                                                class=" cursor-pointer text-[11px] font-medium text-theme-tertiary ">
                                                                Running...
                                                            </span>

                                                        </div>
                                                        <Running v-if="isProcessing" />
                                                    </div>

                                                </div>
                                            </div>
                                        </div>
                                        <div class=" mr-2 text-right flex items-center gap-2">
                                            <div
                                                class="  border-r border-theme-lux h-[18px] flex items-center gap-0.5 px-2">
                                                <!-- Start Backtest Button v-show="!resultAvailable"     :disabled="isRunning" -->
                                                <Indicators v-if="false" />


                                                <Running v-if="isRunning" class=" relative -top-[1px]" />

                                                <button
                                                    @click="[startBacktest(), setupBacktestObject.dropdownComponent = false]"
                                                    class=" inline-flex items-center px-1.5 py-0.5  hover:bg-theme-secondary  text-white text-xs font-medium rounded-md transition-colors">
                                                    <!--  v-if="!isRunning" -->
                                                    <svg class=" hover:opacity-80 relative -top-[1px] text-blue-400 cursor-pointer  inline-flex  w-5 h-5 "
                                                        width="40" height="40" viewBox="0 0 40 40" fill="currentColor"
                                                        xmlns="http://www.w3.org/2000/svg">
                                                        <path
                                                            d="M29.1827 23.4967C30.2937 22.5098 30.9999 21.326 31 20.0008C31.0001 18.6757 30.2941 17.4916 29.1834 16.5043C29.1214 16.4492 29.0594 16.3982 28.999 16.3511C28.534 15.9885 25.8693 13.9377 22.701 12.0748C19.3317 10.0937 15.729 8.52206 15.4962 8.42104L15.4636 8.40708C14.1835 7.86811 12.8504 7.84059 11.7215 8.46752C10.5922 9.09474 9.84357 10.2788 9.53601 11.7957C9.50998 11.924 9.49302 12.0458 9.48078 12.1594C9.39917 12.9166 9 16.7789 9 20.0002C9 23.2214 9.39915 27.0835 9.48077 27.8409C9.49302 27.9545 9.50999 28.0764 9.53604 28.2049C9.84363 29.7214 10.5922 30.9051 11.7214 31.5323C12.85 32.1591 14.1828 32.132 15.4628 31.5936L15.4965 31.5792C15.732 31.477 19.3331 29.9061 22.701 27.9259C25.8707 26.0622 28.5363 24.0102 28.9997 23.6488C29.0596 23.602 29.1211 23.5514 29.1827 23.4967Z"
                                                            fill="currentColor" />
                                                    </svg>

                                                </button>


                                                <SetupBacktest :config="config" :callback="(dconfig) => {
                                                    config = dconfig
                                                }" :run="() => {

                                                    startBacktest()

                                                }" />

                                                <!--- divide-x divide-x-gray-300 opacity-40   -->
                                                <span
                                                    class=" border border-theme-lux  ml-1.5 h-[22px] bg-theme-secondary z-40 items-center space-x-0.5 gap-x-0.5  px-0   flex  rounded justify-between ">

                                                    <span @click="[commitCode(), isCommiting = true,]"
                                                        class=" opacity-80 hover:opacity-100  cursor-pointer relative ml-1 right-0  flex items-center justify-center  items-center px-0.5 py-[2px]  hover:bg-theme-secondary  text-white text-xs font-medium ">
                                                        <svg class=" relative -top-[1px] text-purple-400 cursor-pointer  inline-flex  w-4 h-4 "
                                                            viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                                            stroke-width="2">
                                                            <path
                                                                d="M3 20H6.4C9.76031 20 11.4405 20 12.7239 19.346C13.8529 18.7708 14.7708 17.8529 15.346 16.7239C16 15.4405 16 13.7603 16 10.4L16 4M16 4L11 9M16 4L21 9" />
                                                        </svg> <span
                                                            class=" ml-1 text-theme-secondary font-semibold text-[11px] "></span>
                                                    </span>

                                                    <!---- bg-theme-tertiary -->
                                                    <div class=" bg-divider  h-full w-[1px] mr-0.5 ">
                                                    </div>

                                                    <div class="  relative  -bottom-[1.2px] ">
                                                        <div ref="COMMIT"
                                                            :class="commitObject.dropdownComponent ? ` z-50    ` : ``"
                                                            class=" w-full dropdown relative z-40 ">
                                                            <span tabindex="0" role="button" ref="closeCOMMIT"
                                                                id="article-type-dropdowm" type="button"
                                                                :class="commitObject.dropdownComponent ? ' ' : ' '"
                                                                class="  w-full cursor-pointer  px-0 inline-flex items-center
                                                                        gap-x-2 text-xs font-medium rounded-lg 
                                                                        text-gray-800   disabled:opacity-50 disabled:pointer-events-none">
                                                                <span
                                                                    class=" opacity-40 hover:opacity-100  mr-1 inline-flex items-center px-0.5 py-0.5  hover:bg-theme-secondary disabled:bg-indigo-300 text-white text-xs font-medium rounded-md transition-colors">
                                                                    <svg class="  hover:opacity-80 relative top-[1px] text-theme-secondary cursor-pointer  inline-flex  w-3.5 h-3.5 "
                                                                        xmlns="http://www.w3.org/2000/svg" fill="none"
                                                                        viewBox="0 0 24 24" stroke-width="3.5"
                                                                        stroke="currentColor">
                                                                        <path stroke-linecap="round"
                                                                            stroke-linejoin="round"
                                                                            d="m19.5 8.25-7.5 7.5-7.5-7.5" />
                                                                    </svg>
                                                                </span>
                                                            </span>
                                                            <div tabindex="0" v-if="commitObject.dropdownComponent"
                                                                class=" -ml-[220px] select-none mt-[1px]   border-theme-lux absolute w-[290px] min-h-[120px] z-50  flex flex-col p-0 py-1  bg-theme-secondary rounded-box  shadow ">
                                                                <div class="w-full z-50">
                                                                    <div class=" h-full   px-0 py-0">
                                                                        <div class=" px-2 py-1  pb-0 pt-0 ">
                                                                            <div
                                                                                class=" py-2 text-[12px] w-full flex justify-between space-x-[2px]">
                                                                                <span
                                                                                    class="   flex  items-center  text-theme-tertiary ">

                                                                                    <svg class=" w-3 h-3 inline-flex mr-1 "
                                                                                        xmlns="http://www.w3.org/2000/svg"
                                                                                        viewBox="0 0 24 24"
                                                                                        fill="currentColor">
                                                                                        <path fill-rule="evenodd"
                                                                                            d="M4.848 2.771A49.144 49.144 0 0 1 12 2.25c2.43 0 4.817.178 7.152.52 1.978.292 3.348 2.024 3.348 3.97v6.02c0 1.946-1.37 3.678-3.348 3.97a48.901 48.901 0 0 1-3.476.383.39.39 0 0 0-.297.17l-2.755 4.133a.75.75 0 0 1-1.248 0l-2.755-4.133a.39.39 0 0 0-.297-.17 48.9 48.9 0 0 1-3.476-.384c-1.978-.29-3.348-2.024-3.348-3.97V6.741c0-1.946 1.37-3.68 3.348-3.97ZM6.75 8.25a.75.75 0 0 1 .75-.75h9a.75.75 0 0 1 0 1.5h-9a.75.75 0 0 1-.75-.75Zm.75 2.25a.75.75 0 0 0 0 1.5H12a.75.75 0 0 0 0-1.5H7.5Z"
                                                                                            clip-rule="evenodd" />
                                                                                    </svg>
                                                                                    Push Changes <span
                                                                                        class=" text-theme-secondary font-medium">
                                                                                    </span></span>
                                                                            </div>
                                                                            <textarea v-model="changelog"
                                                                                id="description" rows="4"
                                                                                placeholder="Change description... +Added feature 1, 2"
                                                                                class=" mt-2 w-full text-[12px] bg-theme-tertiary text-theme-primary px-3 py-2 border rounded-lg  border border-theme-lux  focus:outline-none focus:ring-0 focus:none"
                                                                                required></textarea>
                                                                        </div>
                                                                        <div
                                                                            class="px-2 py-0.5 mb-2  w-full flex justify-between space-x-3  ">
                                                                            <button
                                                                                @click="commitObject.dropdownComponent = false"
                                                                                class=" cursor-pointer inline-flex  justify-center rounded-lg bg-theme-tertiary px-5 py-1 text-[12px] font-medium text-theme-primary  ">
                                                                                Cancel
                                                                            </button>
                                                                            <button
                                                                                @click="[commitCode(), isCommiting = true,]"
                                                                                class=" cursor-pointer inline-flex  justify-center rounded-lg text-action-button bg-action-button px-5 py-1 text-[12px] font-medium  shadow-sm ">
                                                                                Commit
                                                                            </button>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </span>

                                            </div>
                                            <Options :callback="handleAlgoAction" :dropdown="algoOptions"
                                                :content="algo.name" :setAlgo="(algoP) => {
                                                    selectedAlgo = algoP

                                                }" :algo="selectedAlgo" :sidePanel="{
                                                    margin: false
                                                }" class="mr-3" />
                                            <!--@click="showExportMenu = !showExportMenu" -->
                                        </div>
                                    </div>

                                    <!--- resize-panel  -->

                                    <div id="handle-demo-group-chart-backtest-inner" direction="vertical"
                                        class=" z-1  flex flex-col   h-screen overflow-y-scroll  pr-0 ">

                                        <!-- bg-columns -->
                                        <div class=" h-screen  ">



                                            <VaultDetail v-if="selectedAlgo && toggletabs[4].visible" />
                                            <div class="  h-full flex-1 pt-0 pb-5 ">
                                                <ResizablePanelGroup id="handle-demo-group-1" direction="vertical"
                                                    class="   border-gray-200  ">
                                                    <ResizablePanel :default-size="65" class=" ">
                                                        <!--
                                                                <Chart
                                                                v-if="backtestViewing !== 'code' && resultAvailable &&
                                                                BACKTEST_CHART_DATA !== null && (typeof BACKTEST_CHART_DATA.candles !== 'undefined')"
                                                                :trades="trades" :symbol="config.symbol"
                                                                :BACKTEST_CHART_DATA="BACKTEST_CHART_DATA"
                                                                class=" pb-3 w-full h-full  mt-2 "
                                                                 />
                                                        -->
                                                        <div v-if="paneltabs[0].visible && config.ui.showOhlcv && resultAvailable &&
                                                            BACKTEST_CHART_DATA !== null && (typeof BACKTEST_CHART_DATA.candles !== 'undefined')"
                                                            class=" h-[400px] w-full  mb-[5px] p-0 ">
                                                            <Chart :trades="trades" :symbol="config.symbol"
                                                                :BACKTEST_CHART_DATA="BACKTEST_CHART_DATA"
                                                                class=" bg-layout pb-3 w-full  mb-0.5 mt-0  " />
                                                        </div>
                                                        <!-- backtestViewing === 'code' &&  -->
                                                        <CodeEditor v-if="showCodeEditor && dynamicCode"
                                                            :code="dynamicCode" :callback="updateDynamicCode"
                                                            theme="dark" />

                                                        <div v-if="backtestViewing !== 'code'"
                                                            class=" bg-layout h-[340px] w-full ">
                                                            <!-- <div v-if="paneltabs[0].visible && config.ui.showOhlcv && resultAvailable &&
                                                                BACKTEST_CHART_DATA !== null && (typeof BACKTEST_CHART_DATA.candles !== 'undefined')"
                                                                class=" h-full w-full  mb-[5px] p-0 ">
                                                                <Chart :trades="trades" :symbol="config.symbol"
                                                                    :BACKTEST_CHART_DATA="BACKTEST_CHART_DATA"
                                                                    class=" bg-layout pb-3 w-full  mb-0.5 mt-0  " />
                                                            </div> -->
                                                            <div v-if="false && paneltabs[1].visible"
                                                                class=" mb-0  p-0.5 px-1 pt-1  border-theme-primary flex items-center justify-between">
                                                                <div class="flex-1 items-center space-x-0.5">
                                                                    <div
                                                                        class=" border-b border-theme-layout w-full flex justify-between items-center my-0   ">
                                                                        <!-- Period Navigation tab-active-bg-lux bg-theme-secondary bg-action-button 
                                                                     
                                                                        :class="selectedTradeView === period ? ' bg-action-button  text-action-button  font-medium  ' : '  bg-theme-secondary font-normal  text-theme-tertiary'">
                                                                             
                                                                        bg-action-button  text-action-button 

                                                                        bg-theme-secondary
                                                                    -->
                                                                        <div
                                                                            class="  mt-1 flex justify-between items-center overflow-hidden  ">
                                                                            <div class="flex space-x-[0px]">
                                                                                <button
                                                                                    v-for="(period, index) in tradeViews"
                                                                                    :key="index"
                                                                                    @click="setTradeView(period)"
                                                                                    class="  px-1.5 lg:px-2 py-[3px] text-[11px] lg:text-[11.6px] "
                                                                                    :class="selectedTradeView === period ? ' text-theme-primary border-gray-600 border-b-2  font-medium  ' : '  border-theme-lux font-normal  text-theme-tertiary'">
                                                                                    <svg v-if="false"
                                                                                        class=" relative bottom-[0.5px] text-purple-300 w-3 h-3 inline-flex "
                                                                                        xmlns="http://www.w3.org/2000/svg"
                                                                                        viewBox="0 0 24 24"
                                                                                        fill="currentColor">
                                                                                        <path
                                                                                            d="M5.625 1.5c-1.036 0-1.875.84-1.875 1.875v17.25c0 1.035.84 1.875 1.875 1.875h12.75c1.035 0 1.875-.84 1.875-1.875V12.75A3.75 3.75 0 0 0 16.5 9h-1.875a1.875 1.875 0 0 1-1.875-1.875V5.25A3.75 3.75 0 0 0 9 1.5H5.625Z" />
                                                                                        <path
                                                                                            d="M12.971 1.816A5.23 5.23 0 0 1 14.25 5.25v1.875c0 .207.168.375.375.375H16.5a5.23 5.23 0 0 1 3.434 1.279 9.768 9.768 0 0 0-6.963-6.963Z" />
                                                                                    </svg>
                                                                                    {{ period }}
                                                                                </button>
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>


                                                            <MonthlyPl
                                                                v-if="paneltabs[1].visible && selectedTradeView == 'Monthly P/L'"
                                                                class=" px-2 pt-2 w-full overflow-y-scroll h-[600px]  "
                                                                :trades="trades" />
                                                            <div v-if="false && paneltabs[1].visible"
                                                                class=" flex flex-col px-1 ">
                                                                <Performance
                                                                    class="  px-2   overflow-y-scroll h-[600px] "
                                                                    v-if="performance && resultAvailable && selectedTradeView == 'Overview'"
                                                                    :performance="performance" />
                                                                <BacktestResult
                                                                    v-if="result.statement && selectedTradeView == 'Performance'"
                                                                    class="  w-full overflow-y-scroll h-[600px]  "
                                                                    :metrics="result.statement" :trades="trades" />

                                                                <MonthlyPl v-if="selectedTradeView == 'Monthly P/L'"
                                                                    class=" px-2 pt-2 w-full overflow-y-scroll h-[600px]  "
                                                                    :trades="trades" />

                                                                <TimeAnalysis
                                                                    v-if="selectedTradeView == 'Time Analysis'"
                                                                    class=" px-2 pt-2 w-full overflow-y-scroll h-[600px]  "
                                                                    :trades="trades" />

                                                                <History v-if="selectedTradeView == 'History'"
                                                                    class=" pt-0 w-full h-[800px]  " :trades="trades" />
                                                            </div>

                                                        </div>
                                                    </ResizablePanel>
                                                    <!---  with-handle  
                                                    <div class=" bg-green-700 p-5 w-full h-full border-t border-theme-lux mt-2">
                                                            <Chart class=" h-full" />
                                                        </div>    
                                                    -->
                                                    <ResizableHandle
                                                        class="h-2 mb-1 border-t border-theme-lux   bg-theme-lux hover:bg-gray-200 transition-colors" />

                                                    <ResizablePanel v-if="backtestViewing == 'code'" :default-size="30"
                                                        class="   ">

                                                        <template
                                                            v-if="selectedAlgo && (typeof (selectedAlgo.backtests) !== 'undefined' &&
                                                                typeof (selectedAlgo.backtests[selectedAlgo.backtests.length - 1]) !== 'undefined')">

                                                            <!--- {{   this.backtestLogs.slice(0,20) }} -->

                                                            <LogsReader
                                                                v-if="backtestLogs && backtestViewing === 'code' && selectedAlgo.backtests && showBacktestLogs"
                                                                :logs="backtestLogs.slice(0, 200)" theme="dark" />
                                                        </template>

                                                    </ResizablePanel>


                                                </ResizablePanelGroup>
                                            </div>
                                        </div>

                                    </div>

                                </div>

                            </ResizablePanel>
                            <ResizableHandle class="w-[1px] mb-1 border-l border-theme-primary   bg-theme-lux2  " />

                        </ResizablePanelGroup>

                    </div>
                </div>
            </div>
        </div>
        <ConfirmDialog v-if="showDeleteAlgoDialog" :is-visible="showDeleteAlgoDialog" title="Delete Algo"
            message="Are you sure you want to delete this algo? This action cannot be undone." confirm-text="Delete"
            cancel-text="Cancel" :on-confirm-callback="() => {
                deleteStrategy(selectedAlgo.id)
            }" :on-cancel-callback="() => {
                showDeleteAlgoDialog = false
            }" />
    </div>
</template>

<script>

import VaultDetail from "@/backtesting/backtester.panels/vault-detail.vue"
import Vaults from "@/backtesting/backtester.panels/vaults.vue"
import Algos from "@/backtesting/backtester.panels/algos.vue"
import ConfirmDialog from "@/backtesting/custom.components/confirm-dialog.vue";
import SetupBacktest from "@/backtesting/forex.components/config.vue"
import Indicators from "@/backtesting/forex.components/indicators.vue"
import Running from "@/backtesting/custom.components/running.vue"
import BacktestResultIndicator from "@/backtesting/forex.components/backtest.result.indicator.vue"
import BacktestSetupDatePicker from "@/backtesting/custom.components/backtest.setup.datepicker.vue"
import BacktestSetupDropdown from "@/backtesting/custom.components/backtest.setup.dropdown.vue"
import TimeAnalysis from "@/backtesting/vstrat.charts/time-analysis.vue";
import MonthlyPl from "@/backtesting/vstrat.charts/monthly-performance.vue"
import CodeHistory from "@/backtesting/forex.components/code-history.vue"
import AlgosDropdown from "@/backtesting/custom.components/dropdown.algos.vue"
import Options from "@/backtesting/custom.components/options.vue";
import Aicoder from "@/backtesting/forex.components/aicoder.vue"
import TradeDropdown from "@/backtesting/custom.components/dropdown.trade.vue"
import CodeEditor from "@/backtesting/backtester.panels/code-editor.vue"
//import CodeEditor from "@/backtesting/forex.components/code-editor.vue"
import LogsReader from "@/backtesting/backtester.panels/logs-reader.vue"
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
import { algoStore } from "@/stores/algo.js";
import { useMintStore } from '@/stores/mint';
import Chart from "@/backtesting/forex.components/chart.vue"
import History from "@/backtesting/forex.components/history.vue"
import Copy from "@/backtesting/vstrat.components/copy.vue"
import { config } from "process";
//import TimeAnalysis from "@/backtesting/vstrat.charts/time-analysis.vue";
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
        VaultDetail,
        Vaults,
        Algos,
        ConfirmDialog,
        SetupBacktest,
        Indicators,
        Running,
        BacktestResultIndicator,
        LogsReader,
        BacktestSetupDatePicker,
        BacktestSetupDropdown,
        TimeAnalysis,
        MonthlyPl,
        CodeHistory,
        AlgosDropdown,
        Options,
        Aicoder,
        TradeDropdown,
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

    },
    data() {
        return {
            backtestSideContentVisible: false,


            paneltabs: [
                {
                    id: 'chart-visuals', name: 'Chart Visuals',
                    visible: true,
                    icon: `
           
   


<svg class="  w-5 h-5 inline-flex " xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" ><path d="M9 5v4"/><rect width="4" height="6" x="7" y="9" rx="1"/><path d="M9 15v2"/><path d="M17 3v2"/><rect width="4" height="8" x="15" y="5" rx="1"/><path d="M17 13v3"/><path d="M3 3v16a2 2 0 0 0 2 2h16"/></svg>
      

       
          `,
                    count: 0
                },

                {
                    id: 'overview', name: 'Overview',
                    visible: true,
                    icon: `
           
       

<svg class="  w-5 h-5 inline-flex " xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" ><path d="M14.828 14.828 21 21"/><path d="M21 16v5h-5"/><path d="m21 3-9 9-4-4-6 6"/><path d="M21 8V3h-5"/></svg>
   

          `,
                    count: 0
                },

                {
                    id: 'vaults', name: 'Vaults',
                    visible: true,
                    icon: `
           
       

<svg  class="  w-5 h-5 inline-flex " xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" ><path d="M3 5h1"/><path d="M3 12h1"/><path d="M3 19h1"/><path d="M8 5h1"/><path d="M8 12h1"/><path d="M8 19h1"/><path d="M13 5h8"/><path d="M13 12h8"/><path d="M13 19h8"/></svg>
       
          `,
                    count: 0
                },

            ],


            toggletabs: [
                {
                    id: 'algos', name: 'Algos',
                    visible: false,
                    icon: `
           
   

<svg  class="  w-5 h-5 inline-flex " xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-files-icon lucide-files"><path d="M15 2a2 2 0 0 1 1.414.586l4 4A2 2 0 0 1 21 8v7a2 2 0 0 1-2 2h-8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z"/><path d="M15 2v4a2 2 0 0 0 2 2h4"/><path d="M5 7a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 1.732-1"/></svg>

       
          `,
                    count: 0
                },

                {
                    id: 'backtests', name: 'Backtests',
                    visible: false,
                    icon: `
           
       

<svg  class="  w-5 h-5 inline-flex " xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-database-backup-icon lucide-database-backup"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 12a9 3 0 0 0 5 2.69"/><path d="M21 9.3V5"/><path d="M3 5v14a9 3 0 0 0 6.47 2.88"/><path d="M12 12v4h4"/><path d="M13 20a5 5 0 0 0 9-3 4.5 4.5 0 0 0-4.5-4.5c-1.33 0-2.54.54-3.41 1.41L12 16"/></svg>

       
          `,
                    count: 0
                },
                {
                    id: 'code-history', name: 'Code History',
                    visible: false,
                    icon: `
           
  

<svg  class="  w-5 h-5 inline-flex " xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-git-graph-icon lucide-git-graph"><circle cx="5" cy="6" r="3"/><path d="M5 9v6"/><circle cx="5" cy="18" r="3"/><path d="M12 3v18"/><circle cx="19" cy="6" r="3"/><path d="M16 15.7A9 9 0 0 0 19 9"/></svg>

       
          `,
                    count: 0
                },
                {
                    id: 'aicoder', name: 'Aicoder',
                    visible: false,
                    icon: `
           
      
<svg  class="  w-5 h-5 inline-flex " xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-message-circle-dashed-icon lucide-message-circle-dashed"><path d="M10.1 2.182a10 10 0 0 1 3.8 0"/><path d="M13.9 21.818a10 10 0 0 1-3.8 0"/><path d="M17.609 3.72a10 10 0 0 1 2.69 2.7"/><path d="M2.182 13.9a10 10 0 0 1 0-3.8"/><path d="M20.28 17.61a10 10 0 0 1-2.7 2.69"/><path d="M21.818 10.1a10 10 0 0 1 0 3.8"/><path d="M3.721 6.391a10 10 0 0 1 2.7-2.69"/><path d="m6.163 21.117-2.906.85a1 1 0 0 1-1.236-1.169l.965-2.98"/></svg>
       
          `,
                    count: 0
                },
                {
                    id: 'vaults', name: 'Vaults',
                    visible: false,
                    icon: `
           
   


       <svg  class="  w-5 h-5 inline-flex " xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-file-key2-icon lucide-file-key-2"><path d="M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v6"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><circle cx="4" cy="16" r="2"/><path d="m10 10-4.5 4.5"/><path d="m9 11 1 1"/></svg>
          `,
                    count: 0
                },



            ],


            isProcessing: false,
            processingDuration: '',

            lastBacktestStatement: {
                roi: 0,
                tx: 0,
                wr: 0,
                dd: 0,

            },
            selectedDropdowns: {
                symbols: 1,
                timeframes: 4,
                algos: 0,

            },

            showBacktestLogs: false,
            backtestLogs: [],
            algoId: null,
            changelog: '',
            setupBacktestObject: {
                dropdownComponent: false
            },

            commitObject: {
                dropdownComponent: false
            },

            selectedAlgo: null,
            algoStateStore: algoStore(),
            algo: {
                name: 'Gold scalper',
            },
            algos: [],

            BACKTEST_CHART_DATA: [],
            selectedQuickTest: 'None',
            quickTest: ['None', '1 Week', '1 Month', '3 Months', '6 Months', '1 Year', '2 Years', '3 Years'],
            timeframes: ["D1", "H4", "H1", "M30", "M15", "M5", "M1"],
            symbols: ["SOLUSDT", "ADAUSDT", "BTCUSDT", "ETHUSDT",],
            // "PAXGUSDT", "BTCUSD", "XAUUSD", "ETHUSD", "LTCUSD", "LINKUSD", "XRPUSD", "USDJPY", "GBPUSD"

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
                    {
                        name: "Run", action: "run", icon: `<svg  class=" relative -top-[1px] text-blue-400 cursor-pointer  inline-flex  w-5 h-5 "  width="40" height="40" viewBox="0 0 40 40" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
<path d="M29.1827 23.4967C30.2937 22.5098 30.9999 21.326 31 20.0008C31.0001 18.6757 30.2941 17.4916 29.1834 16.5043C29.1214 16.4492 29.0594 16.3982 28.999 16.3511C28.534 15.9885 25.8693 13.9377 22.701 12.0748C19.3317 10.0937 15.729 8.52206 15.4962 8.42104L15.4636 8.40708C14.1835 7.86811 12.8504 7.84059 11.7215 8.46752C10.5922 9.09474 9.84357 10.2788 9.53601 11.7957C9.50998 11.924 9.49302 12.0458 9.48078 12.1594C9.39917 12.9166 9 16.7789 9 20.0002C9 23.2214 9.39915 27.0835 9.48077 27.8409C9.49302 27.9545 9.50999 28.0764 9.53604 28.2049C9.84363 29.7214 10.5922 30.9051 11.7214 31.5323C12.85 32.1591 14.1828 32.132 15.4628 31.5936L15.4965 31.5792C15.732 31.477 19.3331 29.9061 22.701 27.9259C25.8707 26.0622 28.5363 24.0102 28.9997 23.6488C29.0596 23.602 29.1211 23.5514 29.1827 23.4967Z" fill="currentColor"/>
</svg>
` },
                    {
                        name: "Deploy", action: "deploy", icon: `
     <svg class=" relative -top-[1px] text-green-400 cursor-pointer  inline-flex  w-5 h-5 "   width="40" height="40" viewBox="0 0 40 40" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
          <path d="M21.8291 8.08626C21.4108 7.93277 21.0098 8.00109 20.6906 8.15524C20.4063 8.29257 20.1719 8.50291 19.9874 8.69344C19.6314 9.06113 19.2206 9.61601 18.7533 10.247L18.71 10.3056L12.1844 19.1167L12.1445 19.1706C11.8034 19.6311 11.4854 20.0603 11.2864 20.4282C11.0834 20.8037 10.8406 21.4071 11.1379 22.056C11.4464 22.7294 12.0854 22.9166 12.5126 22.9829C12.9175 23.0457 13.44 23.0455 13.9866 23.0454L14.0571 23.0454H16.6981C16.842 23.0454 16.9563 23.0455 17.0545 23.0474L17.0549 23.0621C17.0576 23.1785 17.0577 23.3143 17.0577 23.4878L17.0577 29.278C17.0576 30.0845 17.0576 30.7861 17.1227 31.3032C17.1565 31.5712 17.2166 31.8764 17.352 32.1539C17.5006 32.4585 17.7584 32.7624 18.1708 32.9137C18.5891 33.0672 18.9902 32.9989 19.3093 32.8447C19.5937 32.7074 19.828 32.4971 20.0125 32.3065C20.3685 31.9389 20.7793 31.384 21.2466 30.753L27.8155 21.8833L27.8555 21.8293C28.1966 21.3689 28.5146 20.9397 28.7135 20.5718C28.9165 20.1963 29.1593 19.5929 28.862 18.944C28.5535 18.2706 27.9145 18.0833 27.4874 18.0171C27.0824 17.9543 26.5599 17.9544 26.0134 17.9546L25.9429 17.9546H23.3018C23.1579 17.9546 23.0436 17.9545 22.9454 17.9526L22.9451 17.9379C22.9423 17.8215 22.9422 17.6857 22.9422 17.5122L22.9422 11.722C22.9423 10.9155 22.9423 10.2139 22.8772 9.69674C22.8434 9.42878 22.7833 9.12364 22.6479 8.84609C22.4993 8.54147 22.2416 8.23761 21.8291 8.08626Z" fill="currentColor"/>
          </svg> 
` },
                    {
                        name: "Edit", action: "edit", icon: `<svg class=" relative -top-[1px] text-theme-tertiary cursor-pointer  inline-flex  w-5 h-5 "  width="40" height="40" viewBox="0 0 40 40" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
<path d="M25.3324 18.6044L21.3957 14.6676L19.9815 13.2534L11.4057 21.8292L11.3088 21.9259C10.848 22.3851 10.429 22.8027 10.2064 23.3506C9.98383 23.8985 9.99294 24.49 10.003 25.1403L10.005 25.2773L10.0302 27.1179L10.0309 27.1702C10.0362 27.5594 10.0413 27.9437 10.0881 28.2619C10.1412 28.623 10.2647 29.0396 10.6126 29.3875C10.9605 29.7354 11.3771 29.8589 11.7382 29.912C12.0563 29.9587 12.4405 29.9639 12.8296 29.9691L12.8822 29.9698L14.7227 29.9951L14.8595 29.9971C15.51 30.0071 16.1015 30.0162 16.6495 29.7936C17.1974 29.5711 17.615 29.1521 18.0741 28.6913L18.1708 28.5944L26.7467 20.0186L25.3324 18.6044Z" fill="currentColor"/>
<path d="M21.4211 27.9952C20.8688 27.9952 20.4211 28.4429 20.4211 28.9952C20.4211 29.5474 20.8688 29.9952 21.4211 29.9952L29.0001 29.9952C29.5523 29.9952 30.0001 29.5474 30.0001 28.9952C30.0001 28.4429 29.5523 27.9952 29.0001 27.9952L21.4211 27.9952Z" fill="currentColor"/>
<path d="M22.8103 13.2538L26.7462 17.1897L28.1606 18.6041C28.6254 18.1367 29.0274 17.7189 29.3221 17.3326C29.7053 16.8303 30.0001 16.2657 30.0001 15.5673C30.0001 14.869 29.7053 14.3043 29.3221 13.8021C28.9658 13.3351 28.4526 12.8219 27.8613 12.2308L27.7693 12.1387C27.1781 11.5475 26.665 11.0343 26.1979 10.6779C25.6957 10.2948 25.1311 10 24.4327 10C23.7344 10 23.1697 10.2948 22.6675 10.6779C22.2812 10.9727 21.8634 11.3747 21.396 11.8394L22.8103 13.2538Z" fill="currentColor"/>
</svg>

` },
                    //                     {
                    //                         name: "Duplicate", action: "duplicate", icon: `<svg class=" relative -top-[1px] text-theme-tertiary cursor-pointer  inline-flex  w-5 h-5 "   viewBox="0 0 40 40" fill="currentColor"
                    // xmlns="http://www.w3.org/2000/svg">
                    // <path fill-rule="evenodd" clip-rule="evenodd" d="M9 15C9 10.5817 12.5817 7 17 7H22C22.5523 7 23 7.44772 23 8C23 8.55228 22.5523 9 22 9H17C13.6863 9 11 11.6863 11 15V24C11 24.5523 10.5523 25 10 25C9.44772 25 9 24.5523 9 24V15Z" fill="currentColor"
                    // />
                    // <path d="M25.7954 10.7586C24.996 10.6923 24.0068 10.6923 22.7712 10.6923H20.8651C19.6296 10.6923 18.6404 10.6923 17.841 10.7586C17.0199 10.8267 16.3107 10.9699 15.6587 11.3072C14.6141 11.8476 13.7676 12.7085 13.238 13.7638C12.9084 14.4206 12.7683 15.1351 12.7015 15.9653C12.6363 16.7752 12.6364 17.778 12.6364 19.0341V24.6582C12.6364 25.9143 12.6363 26.9171 12.7015 27.727C12.7683 28.5572 12.9084 29.2717 13.238 29.9285C13.7676 30.9838 14.6141 31.8447 15.6587 32.3851C16.3107 32.7224 17.0199 32.8656 17.841 32.9337C18.6404 33 19.6296 33 20.8652 33H22.7712C24.0068 33 24.996 33 25.7954 32.9337C26.6164 32.8656 27.3257 32.7224 27.9776 32.3851C29.0223 31.8447 29.8688 30.9838 30.3984 29.9285C30.7279 29.2717 30.868 28.5572 30.9348 27.727C31 26.9171 31 25.9144 31 24.6583V19.034C31 17.7779 31 16.7752 30.9348 15.9653C30.868 15.1351 30.7279 14.4206 30.3984 13.7638C29.8688 12.7085 29.0223 11.8476 27.9776 11.3072C27.3257 10.9699 26.6164 10.8267 25.7954 10.7586Z" fill="currentColor"
                    // />
                    // </svg>` },

                    {
                        name: "Delete", action: "delete", icon: `<svg class=" relative -top-[1px] text-red-400 cursor-pointer  inline-flex  w-5 h-5 "  width="40" height="40" viewBox="0 0 40 40" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
<path fill-rule="evenodd" clip-rule="evenodd" d="M20.5 7.00012L20.3649 7.00007C19.6097 6.99962 19.0392 6.99928 18.5441 7.1327C17.2088 7.49253 16.1693 8.5403 15.8131 9.87726C15.681 10.3731 15.6813 10.9446 15.6818 11.7054L15.6818 11.8401V12.2801H10C9.44772 12.2801 9 12.7278 9 13.2801C9 13.8324 9.44772 14.2801 10 14.2801H11.0513L12.2769 26.6062C12.3707 27.5497 12.4468 28.315 12.5574 28.9343C12.6717 29.5744 12.8346 30.1356 13.1422 30.6505C13.6317 31.4699 14.3523 32.1261 15.2135 32.5353C15.7552 32.7927 16.3285 32.9002 16.9744 32.9509C17.5988 33 18.3641 33 19.3065 33H21.6935C22.6359 33 23.4012 33 24.0256 32.9509C24.6715 32.9002 25.2448 32.7927 25.7865 32.5353C26.6477 32.1261 27.3683 31.4699 27.8578 30.6505C28.1654 30.1356 28.3283 29.5744 28.4426 28.9343C28.5532 28.315 28.6293 27.5496 28.7231 26.6061L29.9487 14.2801H31C31.5523 14.2801 32 13.8324 32 13.2801C32 12.7278 31.5523 12.2801 31 12.2801H25.3182V11.8401L25.3182 11.7054C25.3187 10.9446 25.319 10.3731 25.1869 9.87726C24.8307 8.5403 23.7912 7.49253 22.4559 7.1327C21.9608 6.99928 21.3903 6.99962 20.6351 7.00007L20.5 7.00012ZM17.6818 12.2801H23.3182V11.8401C23.3182 10.8833 23.3097 10.6 23.2543 10.3922C23.0809 9.74139 22.5767 9.23658 21.9355 9.0638C21.7314 9.00879 21.4524 9.00011 20.5 9.00011C19.5476 9.00011 19.2686 9.00879 19.0645 9.0638C18.4233 9.23658 17.9191 9.74139 17.7457 10.3922C17.6903 10.6 17.6818 10.8833 17.6818 11.8401V12.2801ZM17.0601 16.605C17.6097 16.5503 18.0995 16.9516 18.1542 17.5011L19.1087 27.1011C19.1634 27.6507 18.7622 28.1405 18.2126 28.1951C17.663 28.2498 17.1732 27.8486 17.1185 27.299L16.164 17.699C16.1094 17.1494 16.5106 16.6596 17.0601 16.605ZM23.9399 16.605C24.4894 16.6596 24.8906 17.1494 24.836 17.699L23.8815 27.299C23.8268 27.8486 23.337 28.2498 22.7874 28.1951C22.2378 28.1405 21.8366 27.6507 21.8913 27.1011L22.8458 17.5011C22.9005 16.9516 23.3903 16.5503 23.9399 16.605Z" fill="currentColor"/>
</svg>
` },
                ]
            },
            backtest: {},
            config: {
                symbol: "XAUUSD",
                timeframe: "M15",
                initialBalance: 100,
                minimumVolume: 98.02,
                trendTradingEnabled: true,
                defaultDates: {
                    startDate: "2024-01-03T00:00:00",
                    endDate: "2025-04-28T00:00:00",
                },
                startDate: "2024-01-03T00:00:00",
                endDate: "2025-04-28T00:00:00",
                maxOpenTrades: 1,
                maxDrawdown: 60,
                ui: {
                    showOhlcv: true,
                    showBacktestPlot: true,
                    showTradeChart: true,
                    showTradeStats: true,
                    showTradePerformance: true,
                },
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
            showCodeEditor: true,
            showDeleteAlgoDialog: false,

            tradeType: 'buy',
            logsViewing: 'backtests',
            backtestViewing: 'code', // backtesting, code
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
            // "Monthly P/L", 
            tradeViews: ["Overview", "Performance", "History",],
            sortBy: 'mcap',

            marketCapTokens: [], // Populate this with realistic data as needed
            trades: [], // Populate this with realistic data as needed
            mints: {},
            showBacktestList: false,
            showCodeHistory: false,
            dynamicCode: ``,
        };
    },
    methods: {
        setPanelVisibility(index) {
            this.paneltabs[index].visible = !this.paneltabs[index].visible;
            //alert(index)
        },
        setTab(index) {
            // mark all as invisible
            for (let i = 0; i < this.toggletabs.length; i++) {
                if (this.toggletabs[index].id !== this.toggletabs[i].id) {
                    this.toggletabs[i].visible = false;
                }
            }
            // check if index is visible or not
            this.toggletabs[index].visible = this.toggletabs[index].visible ? false : true;
            let anySideVisible = false;
            for (let i = 0; i < this.toggletabs.length; i++) {
                if (this.toggletabs[i].visible) {
                    anySideVisible = true;
                }
            }
            if (anySideVisible) {
                this.backtestSideContentVisible = true;
            } else {
                this.backtestSideContentVisible = false;
                this.$forceUpdate();
            }

        },
        deleteStrategy(id) {

            this.QSignal.retrieve('strategies/delete', {
                topic: 'strategies/delete',
                data: {
                    text: '',
                    strategyId: id,
                    //config: JSON.stringify(this.config),
                },
            }, (data) => {
                //console.log(data) // data.data

                //this.commitObject.dropdownComponent = false

                this.showDeleteAlgoDialog = false
                // this.reloadStrategies();
                this.emitter.emit('alert', {
                    type: 'success',
                    message: 'Algo deleted successfully'
                })

            })


        },

        updateDynamicCode(dcode) {
            this.dynamicCode = dcode
            console.log('edit..')

        },

        formatDateString(dateStr) {
            const date = new Date(dateStr);
            return date.toLocaleDateString('en-US', {
                weekday: 'short', // Add weekday name
                year: 'numeric',
                month: 'short',
                day: 'numeric'
            });
        },

        quickToDate(period) {
            // Return empty object if None selected
            if (period === 'None') {
                this.config.startDate = this.config.defaultDates.startDate;
                this.config.endDate = this.config.defaultDates.endDate;
                return;
            }
            const endDate = new Date();
            const startDate = new Date();
            // Calculate start date based on selected period
            switch (period) {
                case '1 Week':
                    startDate.setDate(endDate.getDate() - 7);
                    break;
                case '1 Month':
                    startDate.setMonth(endDate.getMonth() - 1);
                    break;
                case '3 Months':
                    startDate.setMonth(endDate.getMonth() - 3);
                    break;
                case '6 Months':
                    startDate.setMonth(endDate.getMonth() - 6);
                    break;
                case '1 Year':
                    startDate.setFullYear(endDate.getFullYear() - 1);
                    break;
                case '2 Years':
                    startDate.setFullYear(endDate.getFullYear() - 2);
                    break;
                case '3 Years':
                    startDate.setFullYear(endDate.getFullYear() - 3);
                    break;
            }
            // Format dates to required string format
            const formatDate = (date) => {
                return date.toISOString().split('.')[0];
            };
            this.config.startDate = formatDate(startDate);
            this.config.endDate = formatDate(endDate);
        },

        commitCode() {
            this.QSignal.retrieve('strategies/code_history/commit', {
                topic: 'strategies/code_history/commit',
                data: {
                    text: '',
                    code: this.algoStateStore.code,
                    strategyId: this.algoId,
                    changelog: this.changelog !== '' ? this.changelog : '...+',
                    //config: JSON.stringify(this.config),
                },
            }, (data) => {
                //console.log(data) // data.data
                this.commitObject.dropdownComponent = false
            })
        },

        loadStrategies() {
            return new Promise((resolve, reject) => {
                /*
                this.QSignal.retrieve('strategies', {
                    topic: 'strategies',
                    data: {
                        text: '🔻 ea signals',
                        config: JSON.stringify(this.config),
                    },
                }, (data) => {
                    //console.log(data)
                    const strategies = data.data.strategies.map((strategy) => {
                        return {
                            ...strategy
                        }
                    })
                    console.log('stategies: ', strategies)
                    //this.algos = concat( this.alogos, strategies )
                    this.algos = strategies
                    this.$forceUpdate()
                    resolve(0)
                })
                */

                this.StoreSignal.feedback('retrieve/all-algos', {
                    topic: 'retrieve/all-algos',
                    data: {
                        text: '',
                    },
                }, (data) => {
                    // console.log('data: ',data) // data.data
                    const strategies = data.algos.map((strategy) => {
                        return {
                            ...strategy
                        }
                    })
                    console.log('stategies: ', strategies)
                    //this.algos = concat( this.alogos, strategies )
                    this.algos = strategies;
                    this.selectLastAlgo();
                    resolve(0)
                })
            })
        },

        setSideTabContent() {
            // this.toggletabs[0].visible = false;
            // this.toggletabs[0].visible = true;
            this.setTab(0);
            this.$forceUpdate();
        },

        async selectLastAlgo() {
            //const algo = this.algoStateStore.algo;

            const algoId = await this.algoStateStore.algo.id;
            let algo = null;
            await new Promise((resolve) => {
                for (let i = 0; i < this.algos.length; i++) {
                    if (algoId == this.algos[i].id) {
                        algo = { ...this.algos[i] };
                        this.algoId = algoId;
                        this.selectedDropdowns.algos = i;
                        break;
                    }
                }
                resolve(0)
            })
            if (algo) {
                //this.selectedDropdowns.algos = await this.algoStateStore.getLastAlgoPos();
                console.log('selected algo pos >', this.selectedDropdowns.algos)
                this.selectAlgo(algo);
            }
            this.setSideTabContent();

        },
        async selectAlgo(algo) {
            console.log('select algo ✅')
            this.showBacktestList = false;
            this.showBacktestLogs = false;
            this.showCodeHistory = false;
            this.showCodeEditor = false;
            await this.algoStateStore.setCode(algo.code);
            this.dynamicCode = algo.code;
            this.showCodeEditor = true;
            await this.algoStateStore.setAlgo(algo)
            // this mapping is taking time, maybe console.log, we will see
            //const backtests = algo['backtests']
            const backtestLength = algo['backtests'].length;
            if (backtestLength > 0) {
                console.time('m')
                //algo['backtests'] = backtests;
                console.log('selected algo: ', algo)
                this.selectedAlgo = { ...algo };
                console.log('selected algo: ', this.selectedAlgo)
                if (typeof this.selectedAlgo.backtests[backtestLength - 1].logs !== 'object') {
                    const temp = JSON.parse(this.selectedAlgo.backtests[backtestLength - 1].logs);
                    if (temp.length > 0 && temp.length > 100) {
                        this.backtestLogs = [...temp.slice(0, 100)];
                    } else {
                        this.backtestLogs = [...temp];
                    }
                } else {
                    const temp = this.selectedAlgo.backtests[backtestLength - 1].logs;
                    if (temp.length > 0 && temp.length > 100) {
                        this.backtestLogs = [...temp.slice(0, 100)];
                    } else {
                        this.backtestLogs = [...temp];
                    }
                }
                console.timeEnd('m')
            } else {
                algo['backtestList'] = [];
                this.backtestLogs = [];
            }
            this.showBacktestList = true;
            // backtest logs is causing delay
            this.showBacktestLogs = true;
            this.showCodeHistory = true;
            // ---------

            this.setSideTabContent();


        },
        async onAlgoSelection(item, selindex) {
            //console.log('selected algo: ', item)
            this.selectedDropdowns.algos = selindex;
            await this.algoStateStore.setLastAlgoPos(selindex);
            let algo = null;
            await new Promise((resolve) => {
                for (let i = 0; i < this.algos.length; i++) {
                    if (item.id == this.algos[i].id) {
                        algo = { ...this.algos[i] };
                        this.algoId = item.id;
                        break;
                    }
                }
                resolve(0)
            })
            // 
            algo ? this.selectAlgo(algo) : null;
        },

        handleAlgoAction(item) {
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
                case 'delete':
                    // Handle delete
                    console.log('Delete strategy');
                    this.showDeleteAlgoDialog = true;
                    break;
            }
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

        async startBacktest() {
            // if (!this.isFormValid) return
            // Convert dates to milliseconds for API
            // const formData = {
            //     ...this.config,
            //     startDate: new Date(this.config.startDate).getTime(),
            //     endDate: new Date(this.config.endDate).getTime()
            // }
            // Emit event with form data
            //this.$emit('start-backtest', formData)
            this.isRunning = true;

            console.log(this.config)
            this.config.startDate = new Date(this.config.startDate) //.getTime()
            this.config.endDate = new Date(this.config.endDate) //.getTime()
            //  
            // let code = await new Promise( async ( resolve )=>{
            //     this.StoreSignal.feedback('retrieve/code', {
            //             topic: 'retrieve/code',
            //             data: {
            //                 text: '',
            //             },
            //         }, (data) => {
            //             console.log( 'data: >> ',data)
            //             resolve( data.code )
            //             //this
            //     })

            // })


            this.isRunning = true;
            // ::::::: use retriever
            this.QSignal.retrieve('backtest/run', {
                topic: 'backtest/run',
                data: {
                    text: '🔻 ea signals',
                    code: this.dynamicCode, //code, // this.algoStateStore.code,
                    strategy_id: this.algoStateStore.algo.id,
                    config: JSON.stringify(this.config),
                },
            },
                async (data) => {
                    console.log(' retrieve || backtest/run || result ', data)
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

                    // backtest quick status view
                    console.log('data.data.statement.maxDrawdown', data.data.statement.maxDrawdown)
                    let dd = 0;
                    if (data.data.statement.maxDrawdown) {
                        dd = data.data.statement.maxDrawdown.toFixed(2);
                    }
                    this.lastBacktestStatement = {
                        roi: ((data.data.statement.finalBalance - data.data.statement.initialBalance) / data.data.statement.initialBalance * 100).toFixed(2),
                        tx: trades.length,
                        wr: data.data.statement.winRate ? data.data.statement.winRate.toFixed(2) : 0,
                        dd: typeof dd !== 'undefined' ? dd : 0,
                    }


                    this.resultAvailable = true;
                    this.isRunning = false;
                    //this.result = data.data.statement;
                    this.result['statement'] = data.data.statement;
                    console.log('trades >', trades)
                    if (this.config.ui.showBacktestPlot) {
                        // if we want to show backtesting plot
                        this.backtestViewing = 'backtesting'
                    }

                    this.trades = trades.map((trade) => {
                        const result = {
                            ...trade,
                            symbol: this.config.symbol, //'BTC/USDT',
                            signature: '',
                            type: trade.type == 'ORDER_TYPE_BUY' ? 'buy' : 'sell',
                            price: 9,
                            amount: trade.profit,
                        }
                        return result;
                    })

                    if (typeof this.selectedAlgo.backtests[this.selectedAlgo.backtests.length - 1].logs !== 'object') {
                        this.backtestLogs = [...JSON.parse(data.data.logs)];
                    } else {
                        this.backtestLogs = [...data.data.logs];
                    }


                    console.log(this.trades, data, this.result)
                    this.BACKTEST_CHART_DATA = {}
                    this.BACKTEST_CHART_DATA['drawings'] = data.data.drawings;
                    this.BACKTEST_CHART_DATA['trades'] = this.trades;
                    this.BACKTEST_CHART_DATA['data'] = data.data;
                    this.BACKTEST_CHART_DATA['candles'] = data.data.candles.map((candle) => {
                        candle.time = candle.time / 1000;
                        return candle;
                    })
                    //console.log(this.trades, data, this.result)
                    console.log('BACKTEST_CHART_DATA: ', this.BACKTEST_CHART_DATA)
                })

        },
        // Add more methods as needed
    },
    async mounted() {
        // Fetch data for marketCapTokens and trades if needed
        await new Promise((resolve) => {
            setTimeout(async () => {
                await this.loadStrategies();
                resolve(0)
            }, 50)
        })
        console.log('this.algos: ', this.algos)
        // ------------------- 


        //this.mint = this.$route.params.mint
        // this.token = await this.mintStore.getTokenByMint( this.mint );

        // const storedTokens = this.mintStore.tokens;
        // for (let i = 0; i < storedTokens.length; i++) {
        //     this.newTokens.push(storedTokens[i])
        // }

        // const algo = this.algoStateStore.algo;
        // console.log('algo: ', algo)
        // // retrieve alggo
        // await this.algoStateStore.setCode(algo.code)


        // this.emitter.on('date-updated', (data) => {
        //     console.log('date-updated', data)
        //     const d1 = new Date(data.startDate);
        //     this.config.startDate = d1.toISOString().split('.')[0] + 'Z';
        //     const d2 = new Date(data.endDate);
        //     this.config.endDate = d2.toISOString().split('.')[0] + 'Z';

        // });

        // this.GlobalDropdownHandler(
        //     this.$refs.STBACKTEST,
        //     this.$refs.closeSTBACKTEST,
        //     this.setupBacktestObject,
        //     "dropdownComponent",
        //     {
        //         outside: false,
        //         trigger: true,
        //     }
        // );

        this.GlobalDropdownHandler(
            this.$refs.COMMIT,
            this.$refs.closeCOMMIT,
            this.commitObject,
            "dropdownComponent",
            {
                outside: false,
                trigger: true,
            }
        );

        // console.log(' this.token ', this.token)

        /*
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
                    symbol: this.config.symbol, //'BTC/USDT',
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

        */
        // setTimeout(()=>{
        //     this.loadStrategies();
        // },150)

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