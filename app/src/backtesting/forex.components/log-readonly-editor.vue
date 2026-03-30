<template>
    <div class="z-40">
        <div class="h-[700px] w-full">
            <div :id="logId" ref="logContainer" 
                class="h-full font-mono text-[12px] overflow-y-auto p-0.5    ">
                <div v-for="(line, index) in formattedLogs" 
                     :key="index"
                     :class="line.class"
                     class="leading-5 whitespace-pre-wrap">
                    <span class="text-gray-500 mr-2">{{ line.timestamp }}</span>
                    <span v-html="line.content"></span>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    name: 'LogReadonlyEditor',
    props: {
        logs: {
            type: String,
            default: ''
        },
        theme: {
            type: String,
            default: 'dark'
        }
    },
    data() {
        return {
            logId: `log-viewer-${Math.random().toString(36).substr(2, 9)}`,
            mockLog: ` `
        }
    },
    computed: {
        formattedLogs() {

            // const logsFormat = this.logs.map((log)=>{
            //     return {
            //         ...log,
            //         timestamp: new Date().toLocaleTimeString(),
            //         content: this.mockLog,
     
            //     }
            // })

            const lines = ( this.logs ).split('\n');
            return lines.map(line => {
                const timestamp = new Date().toLocaleTimeString();
                let cssClass = '';
                let content = line;

                // Format different types of logs
                if (line.includes('ERROR') || line.includes('🛑')) {
                    cssClass = 'text-red-500';
                } else if (line.includes('WARN')) {
                    cssClass = 'text-yellow-500';
                } else if (line.includes('✳️')) {
                    cssClass = 'text-green-500';
                } else if (line.includes('💬')) {
                    cssClass = 'text-blue-400';
                }else{
                    cssClass = 'text-theme-secondary';
                }

                // Format JSON-like content
                if (line.includes('{') || line.includes('[')) {
                    content = this.formatJsonLike(line);
                }

                
                return {
                    //'',//timestamp,
                    content,
                    class: cssClass
                };
            });
        }
    },
    methods: {
        formatJsonLike(text) {
            return text
                .replace(/[\{\[]/g, '<span class="text-yellow-500">$&</span>')
                .replace(/[\}\]]/g, '<span class="text-yellow-500">$&</span>')
                .replace(/"\w+":/g, '<span class="text-blue-400">$&</span>')
                .replace(/: /g, '<span class="text-gray-400">$&</span>');
        },
        scrollToBottom() {
            if (this.$refs.logContainer) {
                this.$refs.logContainer.scrollTop = this.$refs.logContainer.scrollHeight;
            }
        }
    },
    watch: {
        logs() {
            this.$nextTick(this.scrollToBottom);
        }
    },
    mounted() {
        this.scrollToBottom();
    }
}
</script>

<style scoped>

.terminal-container::-webkit-scrollbar {
    width: 8px;
}

.terminal-container::-webkit-scrollbar-track {
    background: #2a2a2a;
}

.terminal-container::-webkit-scrollbar-thumb {
    background: #444;
    border-radius: 4px;
}

.terminal-container::-webkit-scrollbar-thumb:hover {
    background: #555;
}
</style>