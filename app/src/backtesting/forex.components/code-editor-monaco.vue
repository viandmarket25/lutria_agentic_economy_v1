<template>

    <div class=" border-theme-lux z-40 border-gray-200">
        <div class="p-1  border-theme-lux ">
            <div class="flex items-center justify-between">
                <div class="flex items-center space-x-1">
                  
                    <svg class=" w-3 h-3 inline-flex text-green-500 " xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" >
  <path d="M5.625 1.5c-1.036 0-1.875.84-1.875 1.875v17.25c0 1.035.84 1.875 1.875 1.875h12.75c1.035 0 1.875-.84 1.875-1.875V12.75A3.75 3.75 0 0 0 16.5 9h-1.875a1.875 1.875 0 0 1-1.875-1.875V5.25A3.75 3.75 0 0 0 9 1.5H5.625Z" />
  <path d="M12.971 1.816A5.23 5.23 0 0 1 14.25 5.25v1.875c0 .207.168.375.375.375H16.5a5.23 5.23 0 0 1 3.434 1.279 9.768 9.768 0 0 0-6.963-6.963Z" />
</svg>

                    <span class="text-xs font-medium text-theme-secondary ">strategy.js</span>
                    <span class="text-xs text-theme-tertiary ">TStrategy </span>
                </div>
                <div class=" flex  space-x-3 mr-4 ">
                    <Copy :content="code" />
                </div>
            </div>
        </div>
     
        <div class="h-[700px] w-full">
            <ResizablePanelGroup id="handle-demo-group-2" class="  w-full " direction="vertical">
                <ResizablePanel :default-size="100">
                    <div id="editorContainer" class=" h-full "></div>
                </ResizablePanel>
                <ResizableHandle
                    class="h-2 mb-1 border-t-2 border-theme-lux   bg-theme-lux hover:bg-gray-200 transition-colors" />
                <ResizablePanel :default-size="0">
                    <Debugger v-if="false" :code="code" />
                </ResizablePanel>
            </ResizablePanelGroup>
        </div>
    </div>

</template>
<script>

// Import Monaco Editor CSS for correct styling and fonts
import 'monaco-editor/min/vs/editor/editor.main.css'

import ForexBotEditorDark from "@/lib/editor-themes/theme.github.dark.js" // theme.forex-bot.js
//import ForexBotEditorDark from "@/lib/editor-themes/theme.cobalt.js"
import LightClouds from "@/lib/editor-themes/theme.cloud.js" // theme.cloud.js theme.xcode-default.js  //"@/lib/editor-themes/theme.light-clouds.js" 
import Copy from "@/backtesting/custom.components/copy.vue"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { strategyStore } from "@/stores/strategy.js";
import { algoStore } from "@/stores/algo.js";
import { themeStore } from "@/stores/theme.js";
import Dropdown from "@/backtesting/vstrat.components/dropdown.vue";
import CRangePicker from "@/backtesting/vstrat.components/custom-date-range-picker.vue"
import Debugger from '@/backtesting/vstrat.components/debugger.vue';
import {
    ResizableHandle,
    ResizablePanel,
    ResizablePanelGroup,
} from '@/components/ui/resizable/index.js'
import { createChart } from 'lightweight-charts';

import * as monaco from 'monaco-editor'
self.MonacoEnvironment = {
    getWorker: function (moduleId, label) {
        if (label === 'typescript' || label === 'javascript') {
            return new Worker(
                new URL('monaco-editor/esm/vs/language/typescript/ts.worker?worker', import.meta.url),
                { type: 'module' }
            );
        }
        return new Worker(
            new URL('monaco-editor/esm/vs/editor/editor.worker?worker', import.meta.url),
            { type: 'module' }
        );
    },
};

import Chart from 'chart.js/auto'

export default {
    name: 'CodeEditor',
    props: {
        // theme: {
        //     type: String,
        //     required: false,
        // }

    },

    components: {
        // MonacoEditor,
        Copy,
        Accordion, AccordionContent, AccordionItem, AccordionTrigger,
        Dropdown,
        CRangePicker,
        Debugger,
        ResizableHandle,
        ResizablePanel,
        ResizablePanelGroup,

    },

    data() {

        return {

            theme:'',

            menu: {
                selected: 0,
                list: [
                    { name: 'Config', value: 'config', },
                    { name: '', value: 'history', },
                    { name: '', value: 'insights', },

                ]
            },
            performance: null,
            strategyStateStore: strategyStore(),
            algoStateStore: algoStore(),
            themeStateStore: themeStore(),
            backtest: {},
            code: `// 🔻 Moving Average Crossover Strategy
const        calculateTrailingStop = (position, currentPrice) => {
                    const pipValue = 0.0001;
                    const trailPips = 10;
                    return position.type === 'ORDER_TYPE_BUY' 
                    ? currentPrice.bid - (trailPips * pipValue)
                    : currentPrice.ask + (trailPips * pipValue);
}


const bullish = () => {

        return false;
}

const bearish=() => {

        return true;
}
     `,
            options: {
                automaticLayout: true,
                formatOnType: true,
                formatOnPaste: true,
                colorDecorators: true,
                minimap: {
                    enabled: false,
                    
                },
                //lineHeight: 24,
                // tabSize: 2,
            },
            isDeploying: false,
            result: {},
            editorVisible: true,
            resultAvailable: false,

            chartHeight: 50, // Initial split (50%)
            isResizing: false,
            selectedTimeframe: '1M',
            parameters: {
                dateRange: {
                    start: '',
                    end: ''
                },
                symbol: '',
                strategyType: 'mean_reversion',
                initialBalance: 100000,
                positionSize: 10
            },
            editor: null,
            chart: null,
            isRunning: false,
            results: {
                totalReturn: 0,
                sharpeRatio: 0,
                maxDrawdown: 0,
                winRate: 0,
                totalTrades: 0,
                equityCurve: []
            },
            selectedTemplate: '',
            templates: [
                {
                    name: 'Moving Average Crossover',
                    code: ` 
      `
                },

            ]
        }
    },


    mounted() {
        setTimeout(() => {
            this.initializeEditor()
        }, 150)
       
    },
    beforeUnmount() {

    },
    watch: {
        selectedTemplate(newTemplate) {
            if (newTemplate && this.editor) {
                this.editor.setValue(newTemplate)
            }
        },

    },

    computed: {
        isFormValid() {
            return (
                this.config.symbol &&
                this.config.timeframe &&
                this.config.minimumVolume > 0 &&
                this.config.startDate &&
                this.config.endDate &&
                new Date(this.config.startDate) < new Date(this.config.endDate)
            )
        }
    },
    methods: {

        setMenu(index) {
            this.menu.selected = index;
        },

        async saveStrategy() {
            try {
                const code = this.editor.getValue()
                // Implement save logic here
                console.log('Saving strategy:', code)
                // Show success notification
            } catch (error) {
                console.error('Save failed:', error)
                // Show error notification
            }
        },

        editStrategy() {
            this.editorVisible = true;
            this.resultAvailable = false;
        },

        initializeEditor() {
            // Create isolated theme names for code editor

            this.theme = this.themeStateStore.theme;
            const codeThemeDark = {
                ...ForexBotEditorDark,
                name: 'CodeEditorDark',
            };
            const codeThemeLight = {
                ...LightClouds,
                name: 'CodeEditorLight',
            };
            const append=`






            `
            // Define isolated themes
            monaco.editor.defineTheme('CodeEditorDark', codeThemeDark);
            monaco.editor.defineTheme('CodeEditorLight', codeThemeLight);
            const editor = monaco.editor.create(document.getElementById('editorContainer'), {
                //  || this.code || StrategyCode.code, 
                value: this.algoStateStore.code+append,
                language: "javascript",
               // theme: this.theme === 'dark' ? 'CodeEditorDark' : 'CodeEditorLight',
                 theme: this.theme =='dark' ? 'CodeEditorDark' : 'CodeEditorLight',
                stickyScroll: { enabled: false },
                scrollbar: { horizontal: "hidden" },
                //fontFamily: "'Fira Code'",
                fontFamily: "'Fira Mono', 'Fira Code', 'Menlo', 'monospace'",
                automaticLayout: true,
                formatOnType: true,
                colorDecorators: true,
                minimap: { 
                    enabled: true,
                    size:"fit",
                    maxColumn:110, 
                },
                fontSize: 13.6,
                lineNumbers: "on",
                roundedSelection: false,
                scrollBeyondLastLine: false,
                readOnly: false,
                formatOnPaste: true
            });
            editor.onDidChangeModelContent(() => {
                this.$forceUpdate();
                this.code = editor.getValue();
                this.algoStateStore.setCode(this.code);
            });
            this.editor = editor;

        },

        formatReturn(value) {
            return `${value > 0 ? '+' : ''}${value.toFixed(1)}%`
        }
    }
}
</script>

<style >
#editor {
    font-family: inherit;
}
/* Optionally, ensure the editor container uses the same font */
#editorContainer {
    font-family: 'Fira Mono', 'Fira Code', 'Menlo', monospace;
}

/* Force Monaco Editor font globally */
:global(.monaco-editor),
:global(.monaco-editor .mtk) {
    font-family: 'Fira Mono', 'Fira Code', 'Menlo', monospace !important;
    font-variant-ligatures: none;
}
</style>