<template>
    <div class="z-40">
        <div class="p-1">
            <div class="flex items-center justify-between">
                <div class="flex items-center space-x-1">
                    <span class="text-xs font-medium text-theme-secondary ">logs</span>
                </div>
            </div>
        </div>
        <div class="h-full w-full">
            <Codemirror v-if="false"
                v-model:value="code"
                :options="cmOptions"
                placeholder="test placeholder"
                :height="500"
                @change="changeHandler"
            />

        <!------------ theme="github"  theme="a11y-light"  
        v-model="code"
        -->
            <CodeEditor class=" border h-[500px] w-full" 

             :class="hljs"
            :display-language="true"
            value="code"
            :languages="[['cpp', 'C++'],['javascript']]"
            theme="a11y-light" 
            :line-nums="true"
            :wrap="true" :header="true" width="100%"
            :copy-code="false"
            font-size="14px"
            border-radius="0px"
             ></CodeEditor>
        </div>
    </div>
</template>
<script>
import { strategyStore } from "@/stores/strategy.js";
import { algoStore } from "@/stores/algo.js";
import hljs from 'highlight.js';
import CodeEditor from "simple-code-editor";


export default {
    name: 'LogsReader',
    props: {
        theme: {
            type: String,
            required: false,
        },
        logs: {
            type: [Array, String],
            default: () => []
        },
    },
    components: {
         CodeEditor,
    },
    data() {
        return {
            code: "",
            cmOptions: {
                mode: "javascript", // Use javascript for colorful formatting
                theme: "material-darker", // Try a VSCode-like theme if available
                lineNumbers: true,
                tabSize: 1.2,
                indentWithTabs: false,
                styleActiveLine: true,
                matchBrackets: true,
                autoCloseBrackets: true,
            },
            strategyStateStore: strategyStore(),
            algoStateStore: algoStore(),
        }
    },
    mounted() {
        // Format logs as pretty JS objects for display, one per line
        // if (Array.isArray(this.logs)) {
        //     this.code = this.logs.map(log =>
        //         typeof log === 'object'
        //             ? JSON.stringify(log, null, 2)
        //             : String(log)
        //     ).join('\n\n')
        // } else if (typeof this.logs === 'object') {
        //     this.code = JSON.stringify(this.logs, null, 2)
        // } else {
        //     this.code = String(this.logs)
        // }
    },
    methods: {
        changeHandler(value) {
            this.code = value
            this.algoStateStore.setCode(this.code)
        },
    }
}
</script>
<style >
#editor {
    font-family: inherit;
}
</style>