<template>
    <div id="hs-pro-sidebar" class="hs-overlay [--auto-close:md]
  hs-overlay-open:translate-x-0
  -translate-x-full transition-all duration-300 transform
  w-65 hs-overlay-minified:w-13 overflow-hidden
  hidden
 inset-y-0 z-60 start-0
  bg-columns 
  md:block md:translate-x-0 md:end-auto md:bottom-0" role="dialog" tabindex="-1" aria-label="Sidebar">
        <div class="relative flex flex-col h-full max-h-full">


            <div class="mb-4 px-2 flex flex-col gap-y-3">

                <!-- List -->
                <ul class=" text-[12px] font-semibold flex flex-col gap-y-0.5">
                    <div class=" w-full lg:mb-0.5 p-1 px-0">
                        <!-- Search overflow-hidden -->
                        <div
                            class=" mb-0.5 overflow-hidden  h-[30px]  border-theme-layout  rounded-lg   border  relative flex items-center min-w-[130px]  lg:max-w-md">
                            <input v-model="search" type="text" placeholder="Search agents..." class="  font-normal w-full  h-full pl-9 pr-4 bg-columns rounded-md 
                lg:text-[12px]  text-[13px] text-theme-primary  border-theme-lux  outline-none" />
                            <svg class="absolute left-1.5 w-4 h-4  lg:w-4 lg:h-4 text-theme-muted"
                                xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
                                fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"
                                stroke-linejoin="round">
                                <path d="m21 21-4.34-4.34" />
                                <circle cx="11" cy="11" r="8" />
                            </svg>
                        </div>
                    </div>
                    <li>
                        <span class="ps-2.5 text-[11px] text-neutral-400">Agents</span>
                    </li>
                </ul>
                <!-- End List -->
            </div>

            <!-- Body -->
            <div
                class="hs-overlay-minified:opacity-0 transition-opacity duration-300 pb-4 px-2 size-full flex flex-col gap-y-2 overflow-y-auto [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-thumb]:rounded-none [&::-webkit-scrollbar-track]:bg-scrollbar-track [&::-webkit-scrollbar-thumb]:bg-scrollbar-thumb">
                <div class="flex flex-col">
                    <!-- List -->
                    <ul class="flex flex-col gap-y-0.5">
                        <li v-if="filteredAgents.length === 0">
                            <div class="px-2.5 py-3 text-[11px] text-theme-tertiary">No agents found.</div>
                        </li>
                        <li v-for="(agent, index) in filteredAgents" :key="agent.id || index">
                            <div class="relative group">
                                <button
                                    class="w-full flex items-center gap-x-2 py-1.5 ps-2.5 pe-2 text-[11.5px] text-sidebar-nav-foreground truncate rounded-lg hover:bg-sidebar-nav-active/70 focus:outline-hidden focus:bg-sidebar-nav-focus/70"
                                    :class="isSelected(agent, index) ? 'bg-theme-tertiary' : ''"
                                    @click="handleSelect(agent, index)">
                                    <span class="truncate">{{ agent.name || 'Unnamed Agent' }}</span>
                                </button>
                            </div>
                        </li>
                    </ul>
                    <!-- End List -->
                </div>
            </div>
            <!-- End Body -->
        </div>
    </div>
</template>

<script>
export default {
    name: "AgentSidebarSelect",
    props: {
        agents: {
            type: Array,
            default: () => []
        },
        selectedId: {
            type: [String, Number],
            default: null
        }
    },
    data() {
        return {
            search: "",
            selectedIndex: 0
        };
    },
    computed: {
        filteredAgents() {
            const query = this.search.trim().toLowerCase();
            let list = this.agents || [];

            if (!query) return list;

            return list.filter((agent) => {
                const name = (agent.name || "").toLowerCase();
                const id = String(agent.id || "").toLowerCase();
                return name.includes(query) || id.includes(query);
            });
        }
    },
    methods: {
        handleSelect(agent, index) {
            this.selectedIndex = index;
            this.$emit("select", { agent, index });
        },
        isSelected(agent, index) {
            if (this.selectedId !== null && this.selectedId !== undefined) {
                return String(agent.id) === String(this.selectedId);
            }
            return index === this.selectedIndex;
        },
        getInitials(name) {
            if (!name) return "NA";
            const parts = name.split(" ").filter(Boolean);
            const initials = parts.slice(0, 2).map((part) => part[0]).join("");
            return initials.toUpperCase();
        },
        hasRoi(agent) {
            return typeof agent.roi === "number" && !Number.isNaN(agent.roi);
        },
        formatRoi(roi) {
            return `${roi >= 0 ? "+" : ""}${roi.toFixed(1)}%`;
        }
    }
};
</script>

<style scoped></style>
