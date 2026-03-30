<template>

    <div class=" border-theme-lux z-40 border-gray-200">
        <div class=" h-[calc(100vh-0.7rem)]  w-full">
            <ResizablePanelGroup id="handle-demo-group-2" class="  w-full " direction="vertical">
                <ResizablePanel :default-size="90">
                    <div id="editorContainer" class="  h-full "></div>
                </ResizablePanel>
                <ResizableHandle
                    class="h-2 mb-1 border-t-2 border-theme-lux   bg-theme-lux hover:bg-gray-200 transition-colors" />
                <ResizablePanel :default-size="10">
                    <Debugger v-if="false" :code="code" />
                </ResizablePanel>
            </ResizablePanelGroup>
        </div>
    </div>

</template>
<script>

// Import Monaco Editor CSS for correct styling and fonts
//import 'monaco-editor/min/vs/editor/editor.main.css'

//import ForexBotEditorDark from "@/lib/editor-themes/theme.github.dark.js" // theme.forex-bot.js
import ForexBotEditorDark from "@/lib/editor-themes/theme.cobalt.js"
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
} from '@/components/ui/resizable'

import * as monaco from 'monaco-editor'

export default {
    name: 'CodeEditor',
    props: {
        // theme: {
        //     type: String,
        //     required: false,
        // }

        code: {
            type: String,
            required: false,
        },
        callback: {
            type: Function,
            required: false,
        },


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



            algoId: null,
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
//             code: `// 🔻 Moving Average Crossover Strategy
// const        calculateTrailingStop = (position, currentPrice) => {
//                     const pipValue = 0.0001;
//                     const trailPips = 10;
//                     return position.type === 'ORDER_TYPE_BUY' 
//                     ? currentPrice.bid - (trailPips * pipValue)
//                     : currentPrice.ask + (trailPips * pipValue);
// }


// const bullish = () => {

//         return false;
// }

// const bearish=() => {

//         return true;
// }
//      `,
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
            this.algoId = this.algoStateStore.algo? this.algoStateStore.algo.id : null;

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

        debounce ( fn, delay ){
            let timeout;
            return ( ...args )=>{
                clearTimeout( timeout )
                timeout = setTimeout( ()=> fn( ...args ), delay)
            }
        },

        changeHandler( code ){  
            const act =  this.debounce( 
                async (  )=>{
                    console.log('bounce 2')
                    //  await this.algoStateStore.setCode(code);
                    // save code indexdb
                    this.StoreSignal.feedback('save/code', {
                        topic: 'save/code',
                        data: {
                            text: '',
                            code: code,
                        },
                    }, (data) => {
                        // console.log('data: ',data) // data.data
                    })
                    // save code backend
                    this.QSignal.retrieve('strategies/code/save', {
                        topic: 'strategies/code/save',
                        data: {
                            text: '',
                            code: code,
                            strategyId: this.algoId,
                            changelog: ' ',
                            //config: JSON.stringify(this.config),
                        },
                    }, (data) => {
                        //console.log(data) // data.data
                        //this.commitObject.dropdownComponent = false
                    })

                }, 3000
            )
            act()
            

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
                // || this.algoStateStore.code+append
                value: this.code  || ` `,
                language: "javascript",
                theme: this.theme =='dark' ? 'CodeEditorDark' : 'CodeEditorLight',
                stickyScroll: { enabled: false },
                scrollbar: { horizontal: "hidden" },
                fontFamily: "'Fira Mono', 'Fira Code', 'Menlo', 'monospace'",
                automaticLayout: true,
                formatOnType: true,
                colorDecorators: true,
                minimap: { 
                    enabled: true,
                    size:"fit",
                    maxColumn:50, 
                },
                fontSize: 12.6,
                lineNumbers: "on",
                roundedSelection: false,
                scrollBeyondLastLine: false,
                readOnly: false,
                formatOnPaste: true,
                // --- Improved spacing and tabs ---
                tabSize: 6,
                //insertSpaces: true,
                detectIndentation: false,
                lineHeight: 22, // increased line height for more spacing
                letterSpacing: 0.3, // add letter spacing for text
                //renderWhitespace: "all",
                renderIndentGuides: true,
                // ----------------------------------
            });
            editor.onDidChangeModelContent(() => {
                //this.$forceUpdate();
                //this.code = editor.getValue();
                const code = editor.getValue();
                // looks like the reason why we have been freezing ui
                // this.algoStateStore.setCode(this.code);
                // give code back to algo
                this.callback( code )
                this.changeHandler( code  )
            });
            this.editor = editor;

        },

        formatReturn(value) {
            return `${value > 0 ? '+' : ''}${value.toFixed(1)}%`
        }
    }
}
</script>

<style scoped>
#editor {
    font-family: inherit;
}

/*
#editorContainer {
    font-family: 'Fira Mono', 'Fira Code', 'Menlo', monospace;
}


:global(.monaco-editor),
:global(.monaco-editor .mtk) {
    font-family: 'Fira Mono', 'Fira Code', 'Menlo', monospace !important;
    font-variant-ligatures: none;
}


*/

.monaco-editor .margin .line-numbers {
  font-size: 11px !important;  
  line-height: 1.3 !important;
}

</style>