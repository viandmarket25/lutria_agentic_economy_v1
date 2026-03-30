<template>
    <div class="z-40 " :class=" theme=='dark'?'logs-reader-cm-dark' : 'logs-reader-cm-light' " >
        <div class="p-1 h-[23px] border-b border-theme-lux ">
            <div class="flex items-center justify-between">
                <div class="flex items-center space-x-1">
                    <span class="text-xs font-medium text-theme-secondary ">logs</span>
                </div>
            </div>
        </div>
        <div class="h-full w-full"> 
          
            <Codemirror
                v-model:value="code"
                :options="cmOptions"
                placeholder="test placeholder"
                :height="520"
                @change="changeHandler"
            />   
        </div>
    </div>
</template>
<script>
import { themeStore } from "@/stores/theme.js";
import { strategyStore } from "@/stores/strategy.js";
import { algoStore } from "@/stores/algo.js";
import 'codemirror/lib/codemirror.css'
import 'codemirror/theme/dracula.css'
import 'codemirror/theme/eclipse.css'
import 'codemirror/theme/neo.css'
import 'codemirror/theme/neat.css'
import 'codemirror/theme/solarized.css'
import 'codemirror/theme/idea.css'
import '@/lib/codemirror-themes/theme.dark.css'

// Additional dark themes:
// import 'codemirror/theme/material.css'
// import 'codemirror/theme/monokai.css'
// import 'codemirror/theme/darcula.css'
// import 'codemirror/theme/blackboard.css'
import 'codemirror/mode/javascript/javascript.js'

export default {
    name: 'LogsReader',
    props: {
        // theme: {
        //     type: String,
        //     required: false,
        // },
        logs: {
            type: [Array, String],
            default: () => []
        },
    },
    components: {},
    data() {
        return {
           // logs: [],
           localLogs:[],
            theme:'',
            themeStateStore: themeStore(),
            code: "//----",
            cmOptions: {
                mode: "javascript",
                theme: this.theme === 'light' ? 'neat' : '3024-night',
                lineNumbers: true,
                tabSize: 2,
                indentWithTabs: false,
                styleActiveLine: true,
                matchBrackets: true,
                autoCloseBrackets: true,
                readOnly: true,
                fontSize: 12,
            },
            strategyStateStore: strategyStore(),
            algoStateStore: algoStore(),
        }
    },
    mounted() {
        // Format logs as pretty JS objects for display, one per line
        this.theme = this.themeStateStore.theme;
        console.time('k')
            console.log('backtesting logs', this.logs)

        //  this.code =  this.logs
        if (Array.isArray(this.logs)) {
           // Ensure logs is always an array
            this.code = this.logs.map(log =>
                typeof log === 'object'
                    ? JSON.stringify(log, null, 2)
                    : String(log)
            ).join('\n\n')
        } else if (typeof this.logs === 'object') {
            this.code = JSON.stringify(this.logs, null, 2)
        } else {
            this.code = String(this.logs)
        }
        console.timeEnd('k')

        //console.log( typeof this.logs, this.logs , this.code )
        //this.code = JSON.stringify(this.logs).toString( ) // String(this.logs)

    },
    methods: {
        changeHandler(value) {
            this.code = value
            this.algoStateStore.setCode(this.code)
        },
    },
    watch: {
        theme(newTheme) {
            // Try switching between 'eclipse', 'neo', 'solarized', 'idea' for light themes
            // light dark
            this.cmOptions.theme = newTheme === 'light' ? 'neat' : 'monokai'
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