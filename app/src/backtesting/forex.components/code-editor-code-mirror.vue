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
     
        <div class="h-[700px] w-full" :class=" theme=='dark'?'logs-reader-cm-dark' : 'logs-reader-cm-light' "  >
              <Codemirror v-if="editorLoaded"
                v-model:value="code"
                :options="cmOptions"
                placeholder="test placeholder"
                :height="520"
                @change="changeHandler(code)"
            />
     
        </div>
    </div>

</template>
<script>

//import 'codemirror/lib/codemirror.css'
import 'codemirror/theme/darcula.css'
import 'codemirror/theme/dracula.css'
// //import 'codemirror/theme/eclipse.css'
// import 'codemirror/theme/neo.css'
// import 'codemirror/theme/neat.css'
// import 'codemirror/theme/solarized.css'
import 'codemirror/theme/idea.css'
// Additional dark themes:
//import 'codemirror/theme/material.css'
import 'codemirror/theme/monokai.css'
import 'codemirror/theme/darcula.css'
//import '@/lib/codemirror-themes/theme.darcula.css'
// import '@/lib/codemirror-themes/theme.dark.css'
// import 'codemirror/theme/blackboard.css'
// import 'codemirror/mode/javascript/javascript.js'
// import 'codemirror/theme/base16-light.css'
// import 'codemirror/theme/base16-dark.css'
//import 'codemirror/theme/3024-night.css'

// import 'codemirror/theme/idea.css'
// import 'codemirror/theme/xq-light.css'

//import 'codemirror/theme/3024-day.css'
//import '@codemirror/theme-one-dark'

// Import Monaco Editor CSS for correct styling and fonts
//import 'monaco-editor/min/vs/editor/editor.main.css'

import 'codemirror/addon/edit/matchbrackets.js'
import 'codemirror/addon/edit/closebrackets.js'
import 'codemirror/addon/selection/active-line.js'
import 'codemirror/addon/fold/foldcode.js'
import 'codemirror/addon/fold/foldgutter.js'
import 'codemirror/addon/fold/brace-fold.js'
import 'codemirror/addon/fold/comment-fold.js'
import 'codemirror/addon/search/searchcursor.js'
import 'codemirror/addon/search/search.js'
import 'codemirror/addon/dialog/dialog.js'
import 'codemirror/addon/dialog/dialog.css'
import 'codemirror/addon/comment/comment.js'
import 'codemirror/addon/scroll/annotatescrollbar.js'
import 'codemirror/addon/search/matchesonscrollbar.js'
import 'codemirror/addon/search/matchesonscrollbar.css'
import 'codemirror/addon/hint/show-hint.js'
import 'codemirror/addon/hint/show-hint.css'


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
import { debounce } from 'lodash'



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


            algoId: null,
            theme:'',
            editorLoaded: false,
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
            code: ` `,

            cmOptions: { },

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
            // this.initializeEditor()

            this.theme = this.themeStateStore.theme;


            const append=`






            `

            this.cmOptions =  {
                mode: "javascript",
                theme: this.theme === 'light' ? 'idea' : '3024-night',
                lineNumbers: true,
                tabSize: 2,
                indentWithTabs: false,
                styleActiveLine: true,         // <-- uses addon/selection/active-line.js
                matchBrackets: true,           // <-- uses addon/edit/matchbrackets.js
                autoCloseBrackets: true,       // <-- uses addon/edit/closebrackets.js
                readOnly: false,
                fontSize: 13.6,
                // To use more features, add options like:
                // foldGutter: true,           // <-- uses fold/foldgutter.js
                // gutters: ["CodeMirror-linenumbers", "CodeMirror-foldgutter"],
                // lint: true,                 // <-- if you want linting (needs dependency)
                // hintOptions: { ... },       // <-- for autocomplete
            };

            this.editorLoaded = true;
            this.code = String(this.algoStateStore.code+append, )
            this.algoId = this.algoStateStore.algo.id;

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


        formatReturn(value) {
            return `${value > 0 ? '+' : ''}${value.toFixed(1)}%`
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


.logs-reader-cm-dark .CodeMirror {
    background: #17181b !important;
    color: #f8f8f2 !important;
}
    
.logs-reader-cm-dark .CodeMirror-gutters {
    background: #17181b !important;
    border-right: none !important;
}

.logs-reader-cm-dark .CodeMirror-linenumber {
    color: #5c6370 !important;
}

/*
 -----------
*/

.logs-reader-cm-light .CodeMirror {
    background: #ffffff !important;
    color: #f8f8f2 !important;
}
    
.logs-reader-cm-light .CodeMirror-gutters {
    background: #f1f1f1 !important;
    border-right: none !important;
}

.logs-reader-cm-light .CodeMirror-linenumber {
    color: #5c6370 !important;
}

</style>