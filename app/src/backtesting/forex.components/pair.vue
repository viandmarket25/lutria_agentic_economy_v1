<template>
    <div class="h-screen bg-theme-primary overflow-hidden">
        <!-- Main Container -->
        <div class="  w-full lg:max-w-[1440px] mx-auto p-0 ">
            <!-- Column Grid   grid grid-cols-1 md:grid-cols-3 -->
            <div  class=" w-full flex  gap-4 h-[calc(100vh-2rem)]">

                <!-- New Tokens Column bg-theme-secondary -->
                <div  v-if="token" :class="` `" class=" hidden lg:block md:block w-[300px]  bg-columns lg:rounded-xl overflow-hidden flex flex-col">
                    <div class="px-4 py-2 border-theme flex items-center justify-between">
                        <div class="w-[260px] flex items-center space-x-2">
                            <span class="text-[12px]">☘️</span>
                            <h2 class="text-theme-primary text-[12px] font-semibold">New Tokens</h2>
                            <span class="bg-theme-tertiary text-xs px-2 py-0.5 rounded-full text-theme-muted">
                                {{ newTokens.length }}
                            </span>

                        </div>


                        <button class="p-2 hover:bg-theme-tertiary rounded-lg text-theme-muted transition-colors">
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path
                                    d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                            </svg>
                        </button>
                    </div>
                    <div class=" mx-3 w-full flex justify-between items-center my-0 ">
                        <!-- Period Navigation -->
                        <div
                            class="flex justify-between items-center overflow-hidden rounded-lg border border-theme-lux  ">
                            <div class="flex space-x-[1px]">
                                <button v-for="(period, index) in periods" :key="index" @click="setPeriodPx(period)"
                                    class=" px-1.5 lg:px-3 py-1 text-[11px] lg:text-[12px] "
                                    :class="selectedPeriodPx === period ? '  font-semibold tab-active-bg-lux text-theme-primary' : 'bg-theme-secondary text-theme-primary'">
                                    {{ period }}
                                </button>
                            </div>
                        </div>

                    </div>

                    <div class="flex-1 overflow-y-scroll p-0 lg:p-2 ">

                        <!-- lg:border-none  -->
                        <div v-for="( token, index ) in newTokens "
                            class=" px-0  pb-2 flex justify-between items-center my-2 p-1 lg:mx-2 ">
                         
                            <router-link :to="`/${token.mint}`">
                            <div class="flex items-center space-x-4">
                                <div v-if="false" class="text-[10px] font-bold text-accent w-4">#24</div>
                                <div class="relative">
                                    <div v-if="token.metadata"
                                        class="h-[30px] w-[30px] rounded-full overflow-hidden ring-[1px] ring-gray-300">
                                        <span v-if="TRAvatar && !token.metadata.image"
                                            v-html="TRAvatar({ seed: `token${token.name}` }, 'male')"></span>
                                            <img v-if="token.metadata" :src="token.metadata.image">
                                    </div>

                                </div>
                                <div>
                                    <div class="flex items-center space-x-2">
                                        <span class="text-[12px] font-semibold text-theme-primary ">{{
                                            token.symbol }}</span> <span class=" text-[11px] text-theme-tertiary">
                                        </span>
                                        <span class="text-[11px] text-accent">0.0002234$</span>
                                        <img class="  w-2.5 h-2.5  inline-flex "
                                            src="https://pump.fun/_next/image?url=%2Flogo.png&w=64&q=75">
                                    </div>
                                    <div class="flex items-center space-x-2 text-[10px]">

                                        <span class="text-zinc-400">Liq <span
                                                class=" text-theme-secondary font-medium">${{ token.liquidity.toFixed(2)
                                                }}</span></span>
                                        <span class="text-zinc-500">•</span>
                                        <span class="text-zinc-400">MC <span
                                                class=" text-theme-secondary font-medium">${{
                                                    token.marketCapSol.toFixed(2) }}</span></span>
                                        <span class="text-zinc-500">•</span>



                                        <span class="text-zinc-400">
                                            <svg class=" relative -top-[1px] w-3 h-3 inline-flex"
                                                xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
                                                fill="currentColor">
                                                <path
                                                    d="M4.5 6.375a4.125 4.125 0 1 1 8.25 0 4.125 4.125 0 0 1-8.25 0ZM14.25 8.625a3.375 3.375 0 1 1 6.75 0 3.375 3.375 0 0 1-6.75 0ZM1.5 19.125a7.125 7.125 0 0 1 14.25 0v.003l-.001.119a.75.75 0 0 1-.363.63 13.067 13.067 0 0 1-6.761 1.873c-2.472 0-4.786-.684-6.76-1.873a.75.75 0 0 1-.364-.63l-.001-.122ZM17.25 19.128l-.001.144a2.25 2.25 0 0 1-.233.96 10.088 10.088 0 0 0 5.06-1.01.75.75 0 0 0 .42-.643 4.875 4.875 0 0 0-6.957-4.611 8.586 8.586 0 0 1 1.71 5.157v.003Z" />
                                            </svg>

                                            <span class=" text-theme-secondary font-medium">
                                                5</span></span>
                                        <span class="text-zinc-500">•</span>



                                        <span class="text-zinc-400">4s</span>
                                    </div>
                                </div>
                            </div>

                            </router-link>


                            <div v-if="false" class="text-right">




                                <div class=" min-w-[60px] flex items-center space-x-2 text-[10px]">

                                    <span class="text-zinc-400"> {{ shortenAddress(token.mint) }}
                                        <Copy class=" ml-1 inline-flex " :content="token.mint" />
                                    </span>
                                </div>
                                <!--@click="showExportMenu = !showExportMenu" -->













                            </div>
                        </div>

                    </div>
                </div>


                <!-- Pair info Column border -->
                <div
                v-if="token"
                    class=" overflow-hidden w-1/2 flex-grow border-theme-lux  bg-columns md:rounded-xl  lg:rounded-xl overflow-hidden flex flex-col">


                    <!-- Similar structure as New Tokens but with market cap specific metrics 
                     
                    lg:border-none border-b border-theme-lux
                    -->

                    <!-- Your Position with Special Styling -->
                    <div class=" border-b border-theme-lux pb-4 flex justify-between items-center my-2 p-2  ">
                        <div class="flex items-center space-x-4">
                            <div class="text-[10px] font-bold text-accent w-4">#24</div>
                            <div class="relative">
                                <div class="h-[32px] w-[32px] rounded-full overflow-hidden ring-2 ring-accent">
                                    <span v-if="TRAvatar && !token.metadata.image" v-html="TRAvatar({ seed: 'you' }, 'male')"></span>
                                    <img v-if="token.metadata" :src="token.metadata.image">
                                </div>

                            </div>
                            <div>
                     
                                <div class="flex items-center space-x-2">
                                    <span class="text-[12px] font-semibold text-theme-primary ">{{ token.symbol }}</span>
                                    <span class=" text-[11px] text-theme-tertiary">{{
                                                token.name.substring(0, 20) }}...</span>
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
                                    <span class=" hidden lg:block md:block  text-zinc-400">62 holders</span>

                                    <img class="  w-3 h-3  inline-flex "
                                    src="https://pump.fun/_next/image?url=%2Flogo.png&w=64&q=75">
                                    <span class="text-zinc-400"> {{ shortenAddress(token.mint) }}
    <Copy class=" z-50 ml-1 inline-flex " :content="token.mint" />
</span> 
<span v-if="token.metadata" class=" mt-0 text-zinc-400"> 

<svg v-if="token.metadata.twitter" class=" bg-theme-tertiary rounded-[2px] p-0.5 w-3 h-3 inline-flex " xmlns="http://www.w3.org/2000/svg" width="1200" height="1227" fill="none" viewBox="0 0 1200 1227"><path fill="#000" d="M714.163 519.284 1160.89 0h-105.86L667.137 450.887 357.328 0H0l468.492 681.821L0 1226.37h105.866l409.625-476.152 327.181 476.152H1200L714.137 519.284h.026ZM569.165 687.828l-47.468-67.894-377.686-540.24h162.604l304.797 435.991 47.468 67.894 396.2 566.721H892.476L569.165 687.854v-.026Z"/></svg>

<svg v-if="token.metadata.website" class=" bg-theme-tertiary rounded-[2px] p-0 ml-1.5 w-3 h-3 inline-flex " xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" >
<path d="M21.721 12.752a9.711 9.711 0 0 0-.945-5.003 12.754 12.754 0 0 1-4.339 2.708 18.991 18.991 0 0 1-.214 4.772 17.165 17.165 0 0 0 5.498-2.477ZM14.634 15.55a17.324 17.324 0 0 0 .332-4.647c-.952.227-1.945.347-2.966.347-1.021 0-2.014-.12-2.966-.347a17.515 17.515 0 0 0 .332 4.647 17.385 17.385 0 0 0 5.268 0ZM9.772 17.119a18.963 18.963 0 0 0 4.456 0A17.182 17.182 0 0 1 12 21.724a17.18 17.18 0 0 1-2.228-4.605ZM7.777 15.23a18.87 18.87 0 0 1-.214-4.774 12.753 12.753 0 0 1-4.34-2.708 9.711 9.711 0 0 0-.944 5.004 17.165 17.165 0 0 0 5.498 2.477ZM21.356 14.752a9.765 9.765 0 0 1-7.478 6.817 18.64 18.64 0 0 0 1.988-4.718 18.627 18.627 0 0 0 5.49-2.098ZM2.644 14.752c1.682.971 3.53 1.688 5.49 2.099a18.64 18.64 0 0 0 1.988 4.718 9.765 9.765 0 0 1-7.478-6.816ZM13.878 2.43a9.755 9.755 0 0 1 6.116 3.986 11.267 11.267 0 0 1-3.746 2.504 18.63 18.63 0 0 0-2.37-6.49ZM12 2.276a17.152 17.152 0 0 1 2.805 7.121c-.897.23-1.837.353-2.805.353-.968 0-1.908-.122-2.805-.353A17.151 17.151 0 0 1 12 2.276ZM10.122 2.43a18.629 18.629 0 0 0-2.37 6.49 11.266 11.266 0 0 1-3.746-2.504 9.754 9.754 0 0 1 6.116-3.985Z" />
</svg></span>

<span class=" border-l border-theme-lux pl-1 flex items-center text-zinc-400"> 
    <svg class=" bg-theme-lux rounded-[2px] p-0.5 ml-1 w-4 h-4 inline-flex " xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" >
  <path d="M9.97.97a.75.75 0 0 1 1.06 0l3 3a.75.75 0 0 1-1.06 1.06l-1.72-1.72v3.44h-1.5V3.31L8.03 5.03a.75.75 0 0 1-1.06-1.06l3-3ZM9.75 6.75v6a.75.75 0 0 0 1.5 0v-6h3a3 3 0 0 1 3 3v7.5a3 3 0 0 1-3 3h-7.5a3 3 0 0 1-3-3v-7.5a3 3 0 0 1 3-3h3Z" />
  <path d="M7.151 21.75a2.999 2.999 0 0 0 2.599 1.5h7.5a3 3 0 0 0 3-3v-7.5c0-1.11-.603-2.08-1.5-2.599v7.099a4.5 4.5 0 0 1-4.5 4.5H7.151Z" />
</svg> Share
</span> 


                                </div>
                            </div>
                        </div>
                        <div class="text-right">

                            <!--@click="showExportMenu = !showExportMenu" -->

                        </div>
                    </div>


                    <div class="flex-1 overflow-auto p-0 pb-5 ">

                        <div class=" px-3 w-full flex justify-between items-center my-0 ">
                            <!-- Period Navigation border border-theme-lux  -->
                            <div class="flex justify-between items-center overflow-hidden rounded-lg  ">
                                <div class="flex space-x-[1px]">
                                    <button v-for="(period, index) in periodsChart" :key="index"
                                        @click="setPeriodChart(period)"
                                        class=" px-1.5 lg:px-3 py-1 text-[11px] lg:text-[11px] "
                                        :class="selectedPeriodChart === period ? '  font-semibold tab-active-bg-lux text-theme-primary' : 'bg-theme-secondary text-theme-primary'">
                                        {{ period }}
                                    </button>
                                </div>
                            </div>

                        </div>


                        <ResizablePanelGroup  id="handle-demo-group-1" direction="vertical"
                        class=" bg-white border-b border-r  border-gray-200  ">
                        <ResizablePanel :default-size="5" class="overflow-y-scroll h-[700px] pb-100">


                            <div class=" w-full h-[340px] border-t border-theme-lux mt-2">
                            <Chart  />
                        </div>
                        </ResizablePanel>
                        <ResizableHandle with-handle class="h-1 bg-gray-100 hover:bg-gray-200 transition-colors" />
                        <ResizablePanel  :default-size="95" class=" z-40 " >



                        <div class="p-4  border-theme flex items-center justify-between">
                            <div class="flex items-center space-x-2">
                                <div class="  w-full flex justify-between items-center my-0 ">
                                    <!-- Period Navigation -->
                                    <div
                                        class="flex justify-between items-center overflow-hidden rounded-lg border border-theme-lux  ">
                                        <div class="flex space-x-[1px]">
                                            <button v-for="(period, index) in tradeViews" :key="index"
                                                @click="setTradeView(period)"
                                                class=" px-1.5 lg:px-3 py-1 text-[11px] lg:text-[12px] "
                                                :class="selectedTradeView === period ? '  font-semibold tab-active-bg-lux text-theme-primary' : 'bg-theme-secondary text-theme-primary'">
                                                {{ period }}
                                            </button>
                                        </div>
                                    </div>

                                </div>


                            </div>

                        </div>


                        <Trades class=" border-t border-theme-lux " :trades="trades" />


                        <div class="flex-1 overflow-auto p-2">

                            <span v-if="trades.length == 0 && false"
                                class=" opacity-20 my-10 flex justify-center min-h-[60px] ">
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
                                    <span class=" mt-3 text-[11px] text-theme-secondary  ">No trades found</span>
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


                <!-- Trades Column bg-columns -->
                <div v-if="token" class=" hidden lg:block md:block  w-[300px] bg-columns rounded-xl overflow-hidden flex flex-col">


                       
                    <div
                    
                    class=" bg-theme-secondary w-full flex justify-between items-center my-0 ">
                            <!-- Period Navigation -->
                            <div
                                class="w-full px-4 py-2 flex justify-between items-center overflow-hidden  border-theme-lux  ">
                              
                              
                                <div class=" text-[12px] w-full flex justify-between space-x-[3px]">
                                    <span class=" flex  items-center  text-theme-tertiary ">🏃🏿‍➡️Rug probability <span
                                                class=" text-theme-secondary font-medium">
                                            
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


                    <div class=" mx-0 mt-1 flex items-center space-x-2">

                        
                        <div class="  w-full flex justify-between items-center my-0 ">
                            <!-- Period Navigation -->
                            <div
                                class="w-full px-4 py-1.5 flex justify-between items-center overflow-hidden  border-b border-theme-lux  ">
                              
                              
                                <div class=" text-[12px] w-full flex justify-between space-x-[3px]">
                                    <span class=" flex flex-col items-center  text-zinc-400">Liq <span
                                                class=" text-theme-secondary font-medium">${{ 
                                                 formatMarketCap(token.liquidityUsd) 
                                                }}</span></span>
                                    
                                    <span class=" flex flex-col items-center text-zinc-400">Price (unit) <span
                                                class=" text-theme-secondary font-medium">$0.000143</span></span>
                                        <span class=" flex flex-col items-center text-zinc-400">Mkt Cap <span
                                                class=" text-theme-secondary font-medium">${{
                                                    formatMarketCap(token.marketCapUsd)   }}</span></span>
                                        
                                </div>
                            </div>

                        </div>





                    </div>





                    <div class=" w-full h-[100px]  border-theme-lux mt-4 ">


                        <div class="trading-form p-2 ">
                            <!-- Buy/Sell Toggle -->
                            <div class="flex border border-theme-lux  bg-theme-secondary p-0.5 rounded-lg mb-2 max-w-[140px]">
                                <button @click="tradeType = 'buy'"
                                    :class="tradeType === 'buy' ? 'bg-green-400 text-theme-lux ' : 'text-theme-lux '"
                                    class="w-1/2 py-1 px-1.5 rounded-md text-xs font-medium transition-all duration-200">
                                    <svg class=" relative -top-[1px] w-3 h-3 inline-flex "
                                        xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                                        <path fill-rule="evenodd"
                                            d="M14.615 1.595a.75.75 0 0 1 .359.852L12.982 9.75h7.268a.75.75 0 0 1 .548 1.262l-10.5 11.25a.75.75 0 0 1-1.272-.71l1.992-7.302H3.75a.75.75 0 0 1-.548-1.262l10.5-11.25a.75.75 0 0 1 .913-.143Z"
                                            clip-rule="evenodd" />
                                    </svg>
                                    Buy
                                </button>
                                <button @click="tradeType = 'sell'"
                                    :class="tradeType === 'sell' ? 'bg-red-400 text-theme-lux' : 'text-theme-secondary'"
                                    class="w-1/2 py-1 px-1.5 rounded-md text-xs font-medium transition-all duration-200">
                                    <svg class=" relative -top-[1px] w-3 h-3 inline-flex "
                                        xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                                        <path fill-rule="evenodd"
                                            d="M5.25 2.25a3 3 0 0 0-3 3v4.318a3 3 0 0 0 .879 2.121l9.58 9.581c.92.92 2.39 1.186 3.548.428a18.849 18.849 0 0 0 5.441-5.44c.758-1.16.492-2.629-.428-3.548l-9.58-9.581a3 3 0 0 0-2.122-.879H5.25ZM6.375 7.5a1.125 1.125 0 1 0 0-2.25 1.125 1.125 0 0 0 0 2.25Z"
                                            clip-rule="evenodd" />
                                    </svg>
                                    Sell
                                </button>
                            </div>

                            <!-- Amount Input with SOL Label -->
                            <div class="mb-1.5">
                                <div class="relative">
                                    <span
                                        class="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-theme-secondary">
                                        Amount
                                    </span>
                                    <input v-model="tradeAmount" type="number"
                                        class="w-full p-1.5 pr-10 pl-16 text-[13px] rounded-lg bg-theme-tertiary border border-theme-lux text-theme-primary focus:outline-none focus:ring-1 focus:ring-accent"
                                        placeholder="0.0">
                                    <span
                                        class="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-theme-secondary">
                                        SOL
                                    </span>
                                </div>
                            </div>

                            <!-- Preset Buttons -->
                            <div v-if="tradeType=='buy'" class="flex flex-wrap gap-[1px] my-2">
                                <button v-for="(preset, index) in presets.buy" :key="preset" @click="tradeAmount = preset"
                                    :class="[index == 0 ? ' rounded-tl-md rounded-bl-md  ' : '', index == preset.length - 1 ? ' rounded-tr-md rounded-br-md  ' : '',]"
                                    class="py-1 px-2.5  bg-theme-tertiary text-theme-primary text-xs hover:bg-theme-lux transition-colors">
                                    {{ preset }}
                                </button>
                            </div>

                            <div v-if="tradeType=='sell'" class="flex flex-wrap gap-[1px] my-2">
                                <button v-for="(preset, index) in presets.sell" :key="preset" @click="tradeAmount = preset"
                                    :class="[index == 0 ? ' rounded-tl-md rounded-bl-md  ' : '', index == preset.length - 1 ? ' rounded-tr-md rounded-br-md  ' : '',]"
                                    class="py-1 px-2.5  bg-theme-tertiary text-theme-primary text-xs hover:bg-theme-lux transition-colors">
                                    {{ preset }}%
                                </button>
                            </div>

                            <!-- Slippage Selection -->
                            <div class="mb-4 px-1 ">
                                <div class="flex items-center justify-between mb-2">
                                    <span class="text-[11px] text-theme-tertiary">Slippage Tolerance</span>
                                    <span class="text-[11px] font-medium text-theme-primary">{{ slippage }}%</span>
                                </div>
                                <div class="flex gap-1.5">
                                    <button v-for="slip in slippagePresets" :key="slip" @click="slippage = slip"
                                        :class="slippage === slip ? 'bg-theme-lux text-theme-primary' : 'text-theme-secondary'"
                                        class="flex-1 py-1 rounded-md text-xs bg-theme-tertiary transition-colors">
                                        {{ slip }}%
                                    </button>
                                </div>
                            </div>

                            <!-- Trade Button -->
                            <button @click="executeTrade" :class="[
                                tradeType === 'buy' ? 'bg-green-500 hover:bg-green-600' : 'bg-red-400 hover:bg-red-500',
                                'w-full py-1.5 rounded-lg text-white text-[12px] font-medium transition-all duration-200 hover:shadow-lg'
                            ]">
                                {{ tradeType === 'buy' ? `Buy ${token.symbol} for ${tradeAmount || '0'} SOL` : 
                                `Sell ${tradeAmount || '0'}% of ${token.symbol}` }}
                            </button>

                            <!-- Additional Trade Info -->
                            <div class="mt-2 px-1 flex justify-between text-[11px] text-theme-secondary">
                                <span>Est. Output: ~{{ calculateOutput() }} tokens</span>
                                <span>Price Impact: {{ calculateImpact() }}%</span>
                            </div>
                        </div>

                    </div>





                </div>




            </div>
        </div>
    </div>
</template>

<script>

import {
    ResizableHandle,
    ResizablePanel,
    ResizablePanelGroup,
} from '@/components/ui/resizable'
import { useMintStore } from '@/stores/mint';
import Chart from "@/backtesting/memes.components/chart.vue"
import Trades from "@/backtesting/memes.components/trades-pair.vue"
import Copy from "@/backtesting/vstrat.components/copy.vue"
export default {
    watch: {
        '$route': function(newRoute, oldRoute) {
            if (newRoute.params.mint !== oldRoute.params.mint) {

                setTimeout( async()=>{

                console.log('Route parameter changed:', newRoute.params.mint);
                // this.updateView( newRoute.params.mint )

                this.loadMint( newRoute.params.mint);
            

                },50)
            
            }
        },
    },
    props:{
        tokenx: {
            type: Object,
            required: false,
        }
    },
    components: {

        ResizableHandle,
    ResizablePanel,
    ResizablePanelGroup,
        Chart,
        Copy,
        Trades

    },
    data() {
        return {
            mint:'',
            mintStore : useMintStore( ),
            token:  null,
            /* {
                    icon: 'https://example.com/icon1.png',
                    mint: '6F6DqpkB9yp5fbKCCqPWCgXRxxDL2zbugEmfE9XxcrXq',
                    symbol: 'COINAI',
                    metadata: {
                        website:'m',
                        twitter:'m',
                    },
                    name: 'CoinArt',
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
                */
            tradeType: 'buy',
            tradeAmount: '',
            slippage: 1,
            presets: {

                buy:  [ 0.01, 0.1, 0.5, 1, 2, 5, 10],
                sell:  [10, 25, 50, 80, 100 ],
            },

            




            slippagePresets: [0.5, 1, 2, 3],



            selectedPeriodPx: '1m',
            selectedTradeView: 'All',
            selectedPeriodChart: '1m',
            periodsChart: ["1s","15s", "1m", "5m", "15m", "30m", "1h", "4h", "12h", "1D"],
            periods: ["1m", "5m", "1h", "6h", "24h"],
            tradeViews: ["All", "Smart", "Holders", "Ai Insights"],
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
        };
    },
    methods: {

       async loadMint( mint ){
            this.mint = mint;  //this.$route.params.mint 
         this.token = await this.mintStore.getTokenByMint( this.mint );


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
        // Add more methods as needed
    },
    async mounted() {
        // Fetch data for marketCapTokens and trades if needed

        this.mint = this.$route.params.mint 
        this.token = await this.mintStore.getTokenByMint( this.mint );

        const storedTokens = this.mintStore.tokens;
        for(let i=0; i<storedTokens.length; i++){
            this.newTokens.push(storedTokens[i])
        }

        console.log(' this.token ',this.token )

        this.QSignal.subscribe('meme-new-tokens', (data) => {
            const token = data.data;
            //console.log( data )
            const modified = {
                icon: 'https://example.com/icon1.png',
                mint: token.mint,
                symbol: token.symbol,
                name: token.name,
                marketCapSol: token.marketCapSol,
                liquidity: token.liquidity,
                liquidityUsd: token.liquidityUsd,
                marketCapUsd: token.marketCapUsd,
                metadata: token.metadata,
                holders: 1500,
                price: 1.23,
                priceChange: 5,
                initialBuy: 0,
                solAmount: 0,
                timestamp: 1738692756712
            };
            this.newTokens.unshift(
                modified
            )


        });


        this.QSignal.subscribe('meme-high-mcap', (data) => {
            const tokens = data.data;
            this.marketCapTokens = tokens;
            //console.log( this.marketCapTokens )

            this.marketCapTokens.map((token) => {
                // ::::::: add token info to mint key
                this.mints[token.mint] = token;
            })



        });

        this.QSignal.subscribe('meme-trade', (data) => {
            const trade = data.data;
            if (typeof this.mints[trade.mint] !== 'undefined') {
                trade['symbol'] = this.mints[trade.mint]['symbol'];
                this.trades.unshift(trade);
                if (this.trades.length > 30) { // Limit to last 30 trades
                    this.trades.pop(); // Remove the oldest trade (from the end)
                }

            }


        })

        this.QSignal.subscribe('meme-trades', (data) => {
            const trades = data.data;
            console.log(this.mints)

            // 
            /*
            amount
            : 
            230468.749999
            marketCapSol
            : 
            257.1491606618905
            mint
            : 
            "2jxARxUVJHarmgFqR4yTcc8XZehE368P911eQWBrpump"
            price
            : 
            0.059226266
            signature
            : 
            "3rLtvf4ZQPtHJV3k8Bf5nNyeGSGQWVPM2QDfwDTKroepSNEhSG7v7VZFN2GMaTvHMqzC7h87BeHjMnzAAStwJC93"
            timestamp
            : 
            1738801941149
            traderPublicKey
            : 
            "4dA8RDjeW8Xg6ZQ9xmb7uPPj8bfx18PDDvtTF2n27wVD"
            type
            : 
            "buy"
            */
            try {
                const result = trades.map((trade) => {
                    //console.log( Object.keys( this.mints).length, trade  )
                    //, this.mints[trade.mint]['symbol'] 
                    if (typeof this.mints[trade.mint] !== 'undefined') {
                        trade['symbol'] = this.mints[trade.mint]['symbol'];
                        return trade;
                    }
                })

                for (let i = result.length - 1; i >= 0; i--) {
                    if (typeof result[i] === 'undefined') {
                        result.splice(i, 1);
                        console.log('undefined trade');
                    } else {
                        //this.trades.push(result[i]);
                    }
                }
                //this.trades = this.trades.slice(-30);

                //console.log(this.trades)
            } catch (error) {
                console.log(error)
            }






        });


    }
};
</script>

<style scoped>
:root {

    --color-bg-columns: #17181b;
    --color-line-chart-lux: #f1f1f1;
    --color-tab-active-bg-lux: #e5e5e5;
    --color-tab-active-border-lux: #f2f2f2;
    --color-tab-inactive-border-lux: #f2f2f2;
    --color-tab-active-text-lux: #000000;
    --color-tab-inactive-text-lux: #666666;
    --color-border-lux: #dddddd;
    --color-bg-lux: #f6f6f6;
    --color-bg-lux2: #f6f6f6;
    --color-text-muted: #6b7280;
    --color-bg-card: #ffffff;
    --color-hover: rgba(0, 0, 0, 0.05);
    --color-bg-primary: #ffffff;
    --color-bg-secondary: #f9fafb;
    --color-bg-tertiary: #f3f4f6;
    --color-text-primary: #111827;
    --color-text-secondary: #374151;
    --color-text-tertiary: #6b7280;
    --color-border: #e5e7eb;
    --color-accent: #059669;
    --color-success: #059669;
    --color-error: #dc2626;
}

:root.dark {

    --color-bg-columns: #17181b;
    --color-line-chart-lux: #202020;
    --color-tab-active-bg-lux: #27282c;
    --color-tab-active-border-lux: #f2f2f2;
    --color-tab-inactive-border-lux: #f2f2f2;
    --color-tab-active-text-lux: #e5e5e5;
    --color-tab-inactive-text-lux: #404040;
    --color-border-lux: #444444;
    --color-border-lux2: #666666;
    --color-bg-lux: rgba(24, 24, 41, 0.89);
    --color-text-muted: #9ca3af;
    --color-bg-card: #18181b;
    --color-hover: rgba(255, 255, 255, 0.05);
    /**  rgba(24, 24, 31, 1);  rgba(24, 27, 31, 1);  */
    --color-bg-primary: #18181b;
    --color-bg-secondary: #ccc;
    --color-bg-tertiary: #27272a;
    --color-text-primary: #f3f4f6;
    --color-text-secondary: #d1d5db;
    --color-text-tertiary: #9ca3af;
    --color-border: #27272a;
    --color-accent: #10b981;
    --color-success: #59cd90;
    --color-error: #dc2626;
}



.bg-columns {
    background-color: var(--color-bg-columns);
}

.bg-theme-primary {
    background-color: var(--color-bg-primary);
}

.bg-theme-secondary {
    background-color: var(--color-bg-secondary);
}

.bg-theme-tertiary {
    background-color: var(--color-bg-tertiary);
}

.text-theme-primary {
    color: var(--color-text-primary);
}

.text-theme-secondary {
    color: var(--color-text-secondary);
}

.text-theme-tertiary {
    color: var(--color-text-tertiary);
}

.border-theme {
    border-color: var(--color-border);
}

.text-success {
    color: var(--color-success);
}

.text-error {
    color: var(--color-error);
}

.text-accent {
    color: var(--color-accent);
}

.bg-theme-card {
    background-color: var(--color-bg-card);
}

.hover\:bg-theme-hover:hover {
    background-color: var(--color-hover);
}

.text-theme-muted {
    color: var(--color-text-muted);
}

.bg-theme-lux {
    background-color: var(--color-bg-lux);
}

.border-theme-lux {
    border-color: var(--color-border-lux);
}

.border-theme-lux2 {
    border-width: 0.8;
    border-color: var(--color-border-lux2);
}



.tab-active-border-lux {
    border-color: var(--color-tab-active-border-lux);
}

.tab-inactive-border-lux {
    border-color: var(--color-tab-inactive-border-lux);
}

.tab-active-text-lux {
    color: var(--color-tab-active-text-lux);
}

.tab-inactive-text-lux {
    color: var(--color-tab-inactive-text-lux);
}

.tab-active-bg-lux {
    background-color: var(--color-tab-active-bg-lux);
}







/* Add your theme classes here */
</style>