<template>
    <div class="  flex flex-col h-full ">
        <!-- Header with filters -->
        <div class="px-4 py-2 border-b border-theme-lux">
            <div class="flex items-center justify-between">
                <span class="text-[12px] text-theme-tertiary">Market Impact</span>
                <div class="flex space-x-2">
                    <button v-for="impact in ['High', 'Medium', 'Low']" 
                            :key="impact"
                            @click="toggleImpactFilter(impact)"
                            :class="[
                                'px-2 py-0.5 rounded text-[10px]',
                                selectedImpacts.includes(impact) 
                                    ? impact === 'High' ? 'bg-red-500/20 text-red-500' 
                                    : impact === 'Medium' ? 'bg-yellow-500/20 text-yellow-500'
                                    : 'bg-blue-500/20 text-blue-500'
                                    : 'bg-theme-lux text-theme-tertiary'
                            ]">
                        {{ impact }}
                    </button>
                </div>
            </div>
        </div>

        <!-- Upcoming high-impact events -->
        <div v-if="upcomingEvents.length" class="border-b border-theme-lux bg-theme-lux/5">
            <div class="px-2 py-2">
                <div v-for="event in upcomingEvents" :key="event.id" 
                     class="flex items-center justify-between mb-2">
                    <div class="flex items-center space-x-2">
                        <div class="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></div>
                        <span class="text-[11px] text-theme-primary">{{ event.title }}</span>
                    </div>
                    <CountdownTimer :time="event.time" class="text-[10px] text-red-500"/>
                </div>
            </div>
        </div>

        <!-- News Feed with Impact Analysis -->
        <div class="flex-1 overflow-y-auto">
            <div v-for="news in newsItems" :key="news.id" 
                 class="px-2 py-1.5 border-b border-theme-lux hover:bg-theme-lux/5 cursor-pointer"
                 @click="showDetail(news)">
                
                <!-- News Header -->
                <div class="flex items-start justify-between mb-1">
                    <div class="flex-1">
                        <div class="flex items-center space-x-2">
                            <span :class="[
                                'text-[10px] px-1.5 rounded',
                                news.impact === 'High' ? 'bg-red-500/20 text-red-500' 
                                : news.impact === 'Medium' ? 'bg-yellow-500/20 text-yellow-500'
                                : 'bg-blue-500/20 text-blue-500'
                            ]">
                                {{ news.impact }}
                            </span>
                            <span class="text-[11px] text-theme-primary font-medium">
                                {{ news.title }}
                            </span>
                        </div>
                        <span class="text-[10px] text-theme-tertiary">
                            {{ news.time }}
                        </span>
                    </div>
                </div>

                <!-- Impact Analysis -->
                <div class="mt-2">
                    <!-- Sentiment Indicator -->
                    <div class="flex items-center space-x-2 mb-1">
                        <div class="flex-1 h-1 bg-theme-lux rounded-full overflow-hidden">
                            <div :class="[
                                'h-full rounded-full',
                                news.sentiment > 0 ? 'bg-green-500' : 'bg-red-500'
                            ]" :style="`width: ${Math.abs(news.sentiment)}%`"></div>
                        </div>
                        <span :class="[
                            'text-[10px]',
                            news.sentiment > 0 ? 'text-green-500' : 'text-red-500'
                        ]">
                            {{ Math.abs(news.sentiment) }}%
                        </span>
                    </div>

                    <!-- Affected Markets -->
                    <div class="flex flex-wrap gap-1">
                        <div v-for="market in news.affectedMarkets" 
                             :key="market.symbol"
                             class="flex items-center space-x-1 px-0.5 py-0.5 rounded bg-theme-lux/20">
                            <span class="text-[10px] text-theme-tertiary">{{ market.symbol }}</span>
                            <span :class="[
                                'text-[10px]',
                                market.impact > 0 ? 'text-green-500' : 'text-red-500'
                            ]">
                                {{ market.impact > 0 ? '+' : '' }}{{ market.impact }}%
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    name: 'MarketNews',
    data() {
        return {
            selectedImpacts: ['High', 'Medium', 'Low'],
            upcomingEvents: [
                {
                    id: 1,
                    title: 'FOMC Interest Rate Decision',
                    time: new Date('2024-03-20T18:00:00Z'),
                    impact: 'High',
                    forecast: '5.50%',
                    previous: '5.50%'
                },
                {
                    id: 2,
                    title: 'ECB Monetary Policy Statement',
                    time: new Date('2024-03-21T12:45:00Z'),
                    impact: 'High',
                    forecast: '4.50%',
                    previous: '4.50%'
                },
                {
                    id: 3,
                    title: 'US Non-Farm Payrolls',
                    time: new Date('2024-04-05T12:30:00Z'),
                    impact: 'High',
                    forecast: '205K',
                    previous: '275K'
                }
            ],
            newsItems: [
                {
                    id: 1,
                    title: 'Fed Maintains Hawkish Stance on Inflation',
                    time: '23 min ago',
                    impact: 'High',
                    sentiment: -45,
                    content: 'Federal Reserve officials maintained their hawkish stance, emphasizing the need to see more evidence of sustained progress on inflation before considering rate cuts.',
                    affectedMarkets: [
                        { symbol: 'EUR/USD', impact: -0.48 },
                        { symbol: 'XAU/USD', impact: -1.12 },
                        { symbol: 'US30', impact: -0.85 },
                        { symbol: 'US500', impact: -0.92 },
                        { symbol: 'USD/JPY', impact: 0.65 }
                    ]
                },
                {
                    id: 2,
                    title: 'ECB Lagarde: Inflation Risks Remain Elevated',
                    time: '1h ago',
                    impact: 'High',
                    sentiment: -32,
                    content: 'ECB President Christine Lagarde emphasized that while inflation is declining, risks remain tilted to the upside, suggesting rates will stay higher for longer.',
                    affectedMarkets: [
                        { symbol: 'EUR/USD', impact: 0.35 },
                        { symbol: 'EUR/GBP', impact: 0.28 },
                        { symbol: 'DE40', impact: -0.45 }
                    ]
                },
                {
                    id: 3,
                    title: 'China Manufacturing PMI Beats Expectations',
                    time: '3h ago',
                    impact: 'Medium',
                    sentiment: 78,
                    content: 'China\'s manufacturing activity expanded at the fastest pace in 13 months, with PMI rising to 52.6 vs 50.8 expected.',
                    affectedMarkets: [
                        { symbol: 'AUD/USD', impact: 0.62 },
                        { symbol: 'USD/CNH', impact: -0.45 },
                        { symbol: 'XCU/USD', impact: 1.15 }
                    ]
                }
            ]
        }
    },
    methods: {
        toggleImpactFilter(impact) {
            if (this.selectedImpacts.includes(impact)) {
                this.selectedImpacts = this.selectedImpacts.filter(i => i !== impact)
            } else {
                this.selectedImpacts.push(impact)
            }
        },
        showDetail(news) {
            // Implement detailed view logic
        },
        async fetchNews() {
            // Implement real news fetching
            // This would connect to your news API
        },
        async analyzeImpact(newsItem) {
            // Implement AI-based impact analysis
            // This would use your ML model to predict market impact
        }
    },
    mounted() {
        this.fetchNews()
        // Set up real-time news updates
        setInterval(this.fetchNews, 60000)
    }
}
</script>
