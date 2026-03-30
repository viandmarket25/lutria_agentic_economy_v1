<template>
    <div class="z-40 " :class="theme == 'dark' ? 'logs-reader-cm-dark' : 'logs-reader-cm-light'">
        <div class="p-1 h-[23px] border-b border-theme-lux ">
            <div class="flex items-center justify-between">
                <div class="flex items-center space-x-1">
                    <span class="text-xs font-medium text-theme-secondary ">logs</span>
                </div>
            </div>
        </div>
        <div class=" h-[calc(100vh-0.7rem)] ">
            <div id="logsContainer" class="  text-[11px]  h-full overflow-y-scroll "></div>
        </div>
    </div>
</template>
<script>
import { themeStore } from "@/stores/theme.js";
import { strategyStore } from "@/stores/strategy.js";
import { algoStore } from "@/stores/algo.js";
import { basicEditor, readonlyEditor } from "prism-code-editor/setups"
import "prism-code-editor/prism/languages/markup"
import "prism-code-editor/prism/languages/javascript"

export default {
    name: 'LogsReader',
    props: {
        // theme: {
        //     type: String,
        //     required: false,
        // },
        logs: {
            type: [Array, String],
            default: () => ['safilara']
        },
    },
    components: {},
    data() {
        return {
            // logs: [],
            editor: null,
            localLogs: [],
            theme: '',
            themeStateStore: themeStore(),
            code: "//----",
            strategyStateStore: strategyStore(),
            algoStateStore: algoStore(),
        }
    },
    mounted() {
        // Format logs as pretty JS objects for display, one per line
        //this.theme = this.themeStateStore.theme;
        console.time('k')
        console.log('backtesting logs', this.logs)
        //  this.code =  this.logs
        if (Array.isArray(this.logs)) {
            // Ensure logs is always an array
            this.code = this.logs.map(log =>
                typeof log === 'object'
                    ? JSON.stringify(log, null, 2)
                    : String(log)
            ).join('\n')
        } else if (typeof this.logs === 'object') {
            this.code = JSON.stringify(this.logs, null, 2)
        } else {
            this.code = String(this.logs)
        }
        console.timeEnd('k')

        this.initializeEditor()

        //console.log( typeof this.logs, this.logs , this.code )
        //this.code = JSON.stringify(this.logs).toString( ) // String(this.logs)

    },
    methods: {
        initializeEditor() {
            this.theme = this.themeStateStore.theme;

            // github-dark atom-one-dark vs-code-dark dracula vs-code-light
            // this.theme == 'dark' ? "atom-one-dark" : "vs-code-light"
            this.editor = basicEditor(

                "#logsContainer",
                {
                    language: "javascript",
                    theme: 'vs-code-light',
                    value: this.code || ` `,
                    extensions: [],
                    onUpdate: (code) => {

                    },
                    //matchBrackets(),
                },
                () => {
                    console.log("ready")
                },
            )
        },
        changeHandler(value) {
            this.code = value
            this.algoStateStore.setCode(this.code)
        },
    },
    watch: {
        theme(newTheme) {
            // Try switching between 'eclipse', 'neo', 'solarized', 'idea' for light themes
            // light dark
            //this.cmOptions.theme = newTheme === 'light' ? 'neat' : 'monokai'
        }
    }
}
</script>
<style>
/* Apply only to this component's CodeMirror */
/*
.logs-reader-cm .CodeMirror {
    background: #17181b !important;
    color: #f8f8f2 !important;
}
    
.logs-reader-cm .CodeMirror-gutters {
    background: #17181b !important;
    border-right: none !important;
}

-------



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