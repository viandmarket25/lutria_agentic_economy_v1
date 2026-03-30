<template>
    <div class="mt-2">

        <div class="mt-2 rounded border-theme-lux  px-2 py-2">
            <div class="text-[11px] text-ui-neutral-400 font-mono flex items-center justify-between">
                <span>DEFI AGENTS</span>
                <span>{{ filesLocal.length }} nodes</span>
            </div>
            <div class="mt-2 space-y-1 text-[12px] text-ui-neutral-300">
                <template v-for="node in filesLocal" :key="node.id">
                    <button v-if="node.type === 'folder'" @click="toggle(node)"
                        class="group w-full flex items-center gap-2 text-left hover:bg-theme-hover rounded px-1 py-0.5">
                        <span class=" text-[14px] text-ui-neutral-400">


                            <svg class=" relative -top-[1px] inline-flex w-4 h-4 " xmlns="http://www.w3.org/2000/svg"
                                fill="none" viewBox="0 0 24 24" stroke-width="2.0" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round"
                                    d="M3.75 9.776c.112-.017.227-.026.344-.026h15.812c.117 0 .232.009.344.026m-16.5 0a2.25 2.25 0 0 0-1.883 2.542l.857 6a2.25 2.25 0 0 0 2.227 1.932H19.05a2.25 2.25 0 0 0 2.227-1.932l.857-6a2.25 2.25 0 0 0-1.883-2.542m-16.5 0V6A2.25 2.25 0 0 1 6 3.75h3.879a1.5 1.5 0 0 1 1.06.44l2.122 2.12a1.5 1.5 0 0 0 1.06.44H18A2.25 2.25 0 0 1 20.25 9v.776" />
                            </svg>


                            <!-- {{ isOpen(node.id) ? '▾' : '▸' }} -->
                        </span>
                        <span class="font-medium truncate max-w-[160px]">{{ node.name }}</span>
                        <span v-if="node.meta" class="text-[10px] text-ui-neutral-400 font-mono">{{ node.meta }}</span>
                        <span class="ml-auto opacity-0 group-hover:opacity-100 transition">
                            <button @click.stop="$emit('create-conversation', { agentId: node.id })"
                                class="inline-flex h-5 w-5 items-center justify-center rounded border border-theme-layout text-ui-neutral-400 hover:text-ui-neutral-200 hover:bg-theme-hover hover:border-theme-layout">
                                <svg class="h-3 w-3" viewBox="0 0 24 24" fill="none"
                                    xmlns="http://www.w3.org/2000/svg">
                                    <path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="1.8"
                                        stroke-linecap="round" />
                                </svg>
                            </button>
                        </span>
                    </button>
                    <transition name="filetree">
                        <div v-if="node.type === 'folder' && isOpen(node.id)" class="ml-4 space-y-1">
                            <div v-for="child in node.children" :key="child.id" @click="$emit('select', { child, parentId: node.id })"
                                class="flex items-center gap-2 px-1 py-0.5 rounded hover:bg-theme-hover cursor-pointer">

                                <span class="ml-4 ">{{ child.name }}</span>
                                <span v-if="child.meta" class="text-[10px] text-ui-neutral-400 font-mono">{{ child.meta
                                    }}</span>
                            </div>
                        </div>
                    </transition>
                    <div v-if="node.type === 'file'"
                        class="flex items-center gap-2 px-1 py-0.5 cursor-pointer hover:bg-theme-hover rounded">
                        <span class="text-ui-neutral-400">•</span>
                        <span class="font-medium">{{ node.name }}</span>
                        <span v-if="node.meta" class="text-[10px] text-ui-neutral-400 font-mono">{{ node.meta }}</span>
                    </div>
                </template>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    props: {
        files: {
            type: Array,
            default: () => [
                {
                    id: 'f1',
                    type: 'folder',
                    name: 'Bullish token hunter',
                    meta: '3 files',
                    children: [
                        { id: 'f1-1', type: 'file', name: 'sol.swing.v1.ts', meta: 'updated 2m' },
                        { id: 'f1-2', type: 'file', name: 'btc.trend.v2.ts', meta: 'updated 8m' },
                        { id: 'f1-3', type: 'file', name: 'risk.guard.ts', meta: 'updated 5m' }
                    ]
                },
                {
                    id: 'f2',
                    type: 'folder',
                    name: 'High market cap',
                    meta: '2 files',
                    children: [
                        { id: 'f2-1', type: 'file', name: 'route.plan.json', meta: 'updated 1m' },
                        { id: 'f2-2', type: 'file', name: 'fills.log', meta: 'updated 3m' }
                    ]
                },
            ]
        }
    },
    data() {
        return {
            filesLocal: this.files,
            openFolders: new Set(['f1'])
        }
    },
    watch: {
        files: {
            handler(nextFiles) {
                this.filesLocal = nextFiles
            },
            deep: true
        }
    },
    methods: {
        toggle(node) {
            const id = node.id
            let isOpen = false
            if (this.openFolders.has(id)) {
                this.openFolders.delete(id)
                isOpen = false
            } else {
                this.openFolders.add(id)
                isOpen = true
            }
            this.openFolders = new Set(this.openFolders)
            this.$emit('toggle', { node, isOpen })
        },
        isOpen(id) {
            return this.openFolders.has(id)
        }
    }
}
</script>

<style scoped>
.filetree-enter-active,
.filetree-leave-active {
    transition: max-height 0.26s ease, opacity 0.26s ease;
    max-height: 200px;
}

.filetree-enter-from,
.filetree-leave-to {
    opacity: 0;
    max-height: 0;
    overflow: hidden;
}

.filetree-enter-to,
.filetree-leave-from {
    opacity: 1;
    max-height: 200px;
    overflow: hidden;
}
</style>
