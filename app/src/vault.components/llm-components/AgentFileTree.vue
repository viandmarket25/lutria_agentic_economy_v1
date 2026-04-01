<template>
    <div class="mt-2">

        <div class="mt-2 rounded border-theme-lux  px-2 py-2 flex flex-col h-full">
            <div class="text-[11px] text-ui-neutral-400 font-mono flex items-center justify-between">
                <span>DEFI AGENTS</span>
                <span>{{ filesLocal.length }} nodes</span>
            </div>
            <div class="mt-2 space-y-1 text-[12px] text-ui-neutral-300 flex-1">
                <template v-for="node in filesLocal" :key="node.id">
                    <button v-if="node.type === 'folder'" @click="toggle(node)"
                        class="group w-full flex items-center gap-2 text-left hover:bg-theme-hover rounded-md px-1.5 py-1 ">
                        <span class=" text-[14px] text-ui-neutral-400">
                            <svg v-if="isOpen(node.id)"
                                class="relative -top-[1px] inline-flex w-4 h-4 transition-all duration-200"
                                :class="isOpen(node.id) ? 'rotate-0 opacity-100 text-ui-neutral-200' : ''"
                                xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                                stroke-width="1.5" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round"
                                    d="M3.75 9.776c.112-.017.227-.026.344-.026h15.812c.117 0 .232.009.344.026m-16.5 0a2.25 2.25 0 0 0-1.883 2.542l.857 6a2.25 2.25 0 0 0 2.227 1.932H19.05a2.25 2.25 0 0 0 2.227-1.932l.857-6a2.25 2.25 0 0 0-1.883-2.542m-16.5 0V6A2.25 2.25 0 0 1 6 3.75h3.879a1.5 1.5 0 0 1 1.06.44l2.122 2.12a1.5 1.5 0 0 0 1.06.44H18A2.25 2.25 0 0 1 20.25 9v.776" />
                            </svg>
                            <svg v-else
                                class="relative -top-[1px] inline-flex w-4 h-4 transition-all duration-200"
                                :class="!isOpen(node.id) ? 'opacity-60 text-ui-neutral-400' : ''"
                                xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                                stroke-width="1.5" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round"
                                    d="M2.25 12.75V12A2.25 2.25 0 0 1 4.5 9.75h15A2.25 2.25 0 0 1 21.75 12v.75m-8.69-6.44-2.12-2.12a1.5 1.5 0 0 0-1.061-.44H4.5A2.25 2.25 0 0 0 2.25 6v12a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9a2.25 2.25 0 0 0-2.25-2.25h-5.379a1.5 1.5 0 0 1-1.06-.44Z" />
                            </svg>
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
                        <div v-if="node.type === 'folder' && isOpen(node.id)" class="ml-0  space-y-1">
                            <div v-for="child in node.children" :key="child.id"
                            class=" px-3 rounded-md py-1 "
                                :class="['group relative flex items-center gap-2 px-1  rounded hover:bg-theme-hover cursor-pointer',
                                    child.id === activeConversationId ? 'bg-theme-tertiary shadow-sm rounded-[6px]' : '']">

                                <button @click="$emit('select', { child, parentId: node.id })"
                                    :class="child.id === activeConversationId ? 'text-theme-primary' : ''"
                                    class="ml-4 text-left flex-1 truncate">
                                    {{ child.name }}
                                </button>
                                <span v-if="child.meta" class="text-[10px] text-ui-neutral-400 font-mono">{{ child.meta
                                    }}</span>
                                <DropdownMenu>
                                    <DropdownMenuTrigger as-child>
                                        <button
                                            class="cursor-pointer opacity-0 group-hover:opacity-100 transition text-ui-neutral-400 hover:text-ui-neutral-200">
                                            <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none"
                                                xmlns="http://www.w3.org/2000/svg">
                                                <path d="M12 6.5c.69 0 1.25-.56 1.25-1.25S12.69 4 12 4s-1.25.56-1.25 1.25S11.31 6.5 12 6.5Zm0 6.5c.69 0 1.25-.56 1.25-1.25S12.69 10 12 10s-1.25.56-1.25 1.25S11.31 13 12 13Zm0 6.5c.69 0 1.25-.56 1.25-1.25S12.69 17 12 17s-1.25.56-1.25 1.25S11.31 19.5 12 19.5Z"
                                                    fill="currentColor" />
                                            </svg>
                                        </button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent align="end"
                                        class="bg-theme-secondary w-[160px] py-2 lg:rounded-box">
                                        <DropdownMenuGroup>
                                            <DropdownMenuItem class="text-[11px] text-ui-neutral-300"
                                                @click="emitChildAction('duplicate', child, node.id)">
                                                Duplicate
                                            </DropdownMenuItem>
                                            <DropdownMenuItem class="text-[11px] text-ui-neutral-300"
                                                @click="emitChildAction('rename', child, node.id)">
                                                Rename
                                            </DropdownMenuItem>
                                            <DropdownMenuSeparator />
                                            <DropdownMenuItem class="text-[11px] text-red-400"
                                                @click="emitChildAction('delete', child, node.id)">
                                                Delete
                                            </DropdownMenuItem>
                                        </DropdownMenuGroup>
                                    </DropdownMenuContent>
                                </DropdownMenu>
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
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'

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
        },
        activeConversationId: {
            type: [String, Number],
            default: null
        }
    },
    components: {
        DropdownMenu,
        DropdownMenuContent,
        DropdownMenuGroup,
        DropdownMenuItem,
        DropdownMenuSeparator,
        DropdownMenuTrigger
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
        emitChildAction(action, child, parentId) {
            this.$emit('child-action', { action, child, parentId })
        },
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
