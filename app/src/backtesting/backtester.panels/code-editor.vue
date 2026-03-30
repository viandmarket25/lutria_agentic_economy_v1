<template>

    <div class="  border-theme-lux z-40 border-gray-200">
        <div class="  h-[calc(100vh-0.7rem)] my-0 w-full">
            <ResizablePanelGroup id="handle-demo-group-2" class="  w-full " direction="vertical">
                <ResizablePanel :default-size="90" class="grid">

                    <div id="editorContainer" class="  text-[11px]  h-full overflow-y-scroll "></div>
                </ResizablePanel>
            </ResizablePanelGroup>
        </div>
    </div>

</template>
<script>

import { createAutocompleteExtension } from "@/lib/prism-extensions/autocomplete"
import { createMinimapExtension } from "@/lib/prism-extensions/minimap"
import { createFoldingExtension } from "@/lib/prism-extensions/folding"



const PRISM_PATH = '@/lib/';
import { basicEditor, readonlyEditor } from "prism-code-editor/setups"
// Importing Prism grammars
import "prism-code-editor/prism/languages/markup"
import "prism-code-editor/prism/languages/javascript"
import "@/lib/prism-themes/prism-atom-dark.css"
import { matchBrackets } from 'prism-code-editor/match-brackets';
import { indentGuides } from 'prism-code-editor/guides';
//import { autoComplete } from 'prism-code-editor/auto-complete';

// Adds automatic indentation and comment toggling
import "prism-code-editor/languages/html"
import "prism-code-editor/languages/clike"
import "prism-code-editor/languages/css"
import { searchWidget, highlightSelectionMatches } from "prism-code-editor/search"
import { defaultCommands, editHistory } from "prism-code-editor/commands"
import { cursorPosition } from "prism-code-editor/cursor"
import { copyButton } from "prism-code-editor/copy-button"
import { matchTags } from "prism-code-editor/match-tags"
import { highlightBracketPairs } from "prism-code-editor/highlight-brackets"


import {
    completeKeywords,
    jsDocCompletion,
    jsxTagCompletion,
    reactTags,
    globalReactAttributes,
    jsSnipets,
    jsContext,
    jsCompletion
} from "prism-code-editor/autocomplete/javascript"

import {
    fuzzyFilter,
    autoComplete
} from "prism-code-editor/autocomplete"
import { registerCompletions } from "prism-code-editor/autocomplete"
import { cssCompletion } from "prism-code-editor/autocomplete/css"



import 'prism-code-editor/layout.css';
import 'prism-code-editor/scrollbar.css';
import "prism-code-editor/layout.css"
import "prism-code-editor/rtl-layout.css"

import "prism-code-editor/copy-button.css"
import "prism-code-editor/invisibles.css"
import "prism-code-editor/guides.css"
import "prism-code-editor/code-folding.css"
import "prism-code-editor/autocomplete.css"
import "prism-code-editor/autocomplete-icons.css"

import "@/css/prism-search.css"

// import {
// 	readOnlyCodeFolding,
// 	markdownFolding,
// 	blockCommentFolding,
// 	bracketFolding,
// 	tagFolding
// } from "prism-code-editor/code-folding"
// import "prism-code-editor/code-folding.css"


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
// import { extensions } from "@tiptap/core";

import "prism-code-editor/autocomplete-icons.css"
import { onKeyUp } from "@vueuse/core";
// const editor = basicEditor(
//   "#editor",
//   {
//     language: "html",
//     theme: "github-dark",
//   },
//   () => console.log("ready"),
// )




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



            codePadding: ' \n' * 80,
            oldCode: '',
            codeLoaded: false,
            localCode: '',
            algoId: null,
            theme: '',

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
            this.algoId = this.algoStateStore.algo ? this.algoStateStore.algo.id : null;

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
        theme: {
            handler(newTheme) {
                alert( newTheme )
                // Update color classes
                document.documentElement.classList.toggle('dark', newTheme === 'dark')
                this.themeStateStore.setTheme(newTheme);
            },
            immediate: true
        }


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

        setPceBackground(color) {
            if (!color) throw new Error('color is required');
            // 1) insert / update a high-specificity stylesheet rule (uses !important)
            const ID = 'pce-bg-override';
            let styleEl = document.getElementById(ID);
            // const rule = `
            //     .pce-textarea,
            //     .prism-code-editor .pce-textarea,
            //     .prism-code-editor,
            //     .pce-textarea pre,
            //     .pce-textarea code {
            //     background: ${color} !important;
            //     background-color: ${color} !important;
            //     background-image: none !important;
            //     }
            // `;
            if (!styleEl) {
                styleEl = document.createElement('style');
                styleEl.id = ID;
                document.head && document.head.appendChild(styleEl);
            }
            //styleEl.textContent = rule;
            // 2) apply inline style to any matching nodes in light DOM
            // it was actually applied here
            const applyInline = el => {
                try {
                    // setProperty supports a priority argument (third param) to add !important
                    el.style.setProperty('background', color, 'important');
                    el.style.setProperty('background-image', 'none', 'important');
                } catch (e) {
                    // fallback
                    el.style.background = color;
                }
            };

            const selectors = [
                '.pce-textarea',
                '.prism-code-editor',
                '.pce-textarea pre',
                '.pce-textarea code',
                '.pce-textarea [contenteditable]'
            ];
            document.querySelectorAll(selectors.join(',')).forEach(applyInline);
            // 3) walk shadow roots and apply inline style there too
            const walkForShadow = root => {
                root.querySelectorAll('*').forEach(node => {
                    if (node.shadowRoot) {
                        // try to find pce elements inside the shadow root
                        node.shadowRoot.querySelectorAll('.pce-textarea, pre, code').forEach(applyInline);
                        // recurse into nested shadow roots
                        walkForShadow(node.shadowRoot);
                    }
                });
            };
            try { walkForShadow(document); } catch (e) { }


        },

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

        debounce(fn, delay) {
            let timeout;
            return (...args) => {
                clearTimeout(timeout)
                timeout = setTimeout(() => fn(...args), delay)
            }
        },

        changeHandler(code) {
            const act = this.debounce(
                async () => {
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

            this.theme = this.themeStateStore.theme;
            // github-dark atom-one-dark vs-code-dark dracula vs-code-light

            // this.theme == 'dark' ? "atom-one-dark" : "vs-code-light"
            // vs-code-light
            this.editor = basicEditor(
                "#editorContainer",
                {
                    language: "javascript",
                    theme: this.theme == 'dark' ? "atom-one-dark" : "vs-code-light", // 'prism-solarized-light', // 
                    value: this.code || ` `,
                    extensions: [],
                    onUpdate: (code) => {
                        //   console.log( code )  
                        //console.log( '======' )    
                        if (this.codeLoaded) {
                            if (this.oldCode !== code && this.oldCode !== '') {
                                // --------
                                this.callback(code)
                                this.changeHandler(code)
                            }
                        } else {
                            if (code !== '' && code !== ' ') {
                                this.codeLoaded = true;
                                this.oldCode = code;
                                console.log(`loaded now, can edit`, code)
                            } else {
                                console.log(`code not loaded yet====`)
                            }
                        }
                    },
                    //matchBrackets(),
                },
                () => {
                    console.log("ready")
                },
            )


            this.editor.addExtensions(
                // matchBrackets(),
                // indentGuides(),
                highlightSelectionMatches(),
                searchWidget(),
                defaultCommands(),
                copyButton(),
                matchTags(),
                highlightBracketPairs(),
                cursorPosition(),
                editHistory(),
                indentGuides(),
                cursorPosition(),
                autoComplete({
                    filter: fuzzyFilter,
                    closeOnBlur: true,
                    explicitOnly: false,
                    preferAbove: false
                }),
                // createAutocompleteExtension({

                // }),
                // createFoldingExtension(),
                // createMinimapExtension(),

            )

            function forceEditorBg(color) {
                const els = document.querySelectorAll('.pce-textarea, .pce-textarea pre, .pce-textarea code');
                els.forEach(el => {
                    el.style.setProperty('background', color, 'important');
                    el.style.setProperty('background-color', color, 'important');
                });
            }

            // const ac = createAutocompleteExtension({

            // })

            // , "jsx", "tsx", "typescript", "ts"
            registerCompletions(["javascript", "js"], {
                context: jsContext,
                sources: [
                    jsCompletion(window),
                    completeKeywords,
                    jsDocCompletion,
                    // jsxTagCompletion(reactTags, globalReactAttributes),
                    // completeFromList(jsSnipets)
                ]
            })

            // listen for change and save code
            /*

                const code = editor.getValue();
                // looks like the reason why we have been freezing ui
                // this.algoStateStore.setCode(this.code);
                // give code back to algo
                this.callback(code)
                this.changeHandler(code)

            */

            //forceEditorBg('#000'); // force black

            setTimeout(() => {
                // 21252b 282c34
                // this.setPceBackground('#21252b')

            }, 100)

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

.prism-editor {
    font-size: 11px !important;

}

/* 
.prism-code-editor {
    background-color: #000000 !important;
}

.pce-textarea {
    background: #000000 !important;
}

.prism-code-editor.pce-wrapper.pce-overlays.pce-textarea{
   background: #000000 !important;
}

textarea{
    background: #000000 !important;
} */

.prism-code-editor {
    --editor__bg: #000000 !important;
    --widget__bg: #000000 !important;

}

.prism-code-editor,
.pce-textarea {
    background: #000000 !important;
}

.prism-code-editor {
    --padding-inline: 1em;
    max-height: 50em;
    line-height: 1.5;
}

.pce-hover-tooltip {
    /* Recommended styles */
    position: sticky;
    left: 0.5em;
    right: 0.5em;
    box-sizing: border-box;

    /* Overriding the monospace font */
    font-family: Arial, Helvetica, sans-serif;

    white-space: normal;

    background: var(--widget__bg);
    padding: 0.3em 0.4em;
    border: 1px solid var(--widget__border);
    border-radius: 0.3em;
    overflow-y: auto;
}

/* Show users they can hover some tokens */
pre.prism-code-editor .token.string {
    border-bottom: 1px dotted #0000;
    transition: border-color 0.2s;
}

pre.prism-code-editor:hover .token.string {
    border-color: #888;
}

.pce-minimap {
    position: absolute;
    right: 0;
    top: 0;
    bottom: 0;
    width: 100px;
    overflow: hidden;
    border-left: 1px solid #ddd;
    background: #fafafa;
}

.pce-minimap-pre {
    margin: 0;
    font-size: 3px;
    /* super tiny text */
    line-height: 4px;
    white-space: pre;
    overflow: hidden;
    height: 100%;
    pointer-events: none;
    /* minimap text not clickable */
}

.pce-minimap-viewport {
    position: absolute;
    left: 0;
    right: 0;
    background: rgba(100, 100, 255, 0.2);
    /* blue highlight */
    border: 1px solid rgba(100, 100, 255, 0.5);
    cursor: grab;
}

.pce-minimap-viewport:active {
    cursor: grabbing;
}
</style>