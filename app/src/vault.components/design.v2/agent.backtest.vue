<template>
    <div class=" w-full relative ">

        <div class=" flex flex-col  ">
            <div v-if="false" class=" w-full px-0 py-1 lg:py-1 border-theme-layout border-b border-t  mx-auto">
                <!-- Grid -->
                <div class="grid sm:grid-cols-2 lg:grid-cols-6 gap-4 sm:gap-6">
                    <!-- Card -->
                    <div class="flex flex-col   rounded-xl">
                        <div class="p-0 px-2 py-3">
                            <div class="flex items-center gap-x-2">
                                <p class="text-[10px] uppercase text-muted-foreground-1">
                                    Total trades
                                </p>
                            </div>
                            <div class="mt-1 flex items-center gap-x-2">
                                <h3 class="text-[12px]  font-medium text-foreground">
                                    1,540
                                </h3>
                            </div>
                        </div>
                    </div>
                    <div class="flex flex-col   rounded-xl">
                        <div class="p-0 px-2 py-3">
                            <div class="flex items-center gap-x-2">
                                <p class="text-[10px] uppercase text-muted-foreground-1">
                                    SUCCESS RATE
                                </p>
                            </div>
                            <div class="mt-1 flex items-center gap-x-2">
                                <h3 class="text-[12px]  font-medium text-foreground">
                                    12/15
                                </h3>
                            </div>
                        </div>
                    </div>
                    <div class="flex flex-col   rounded-xl">
                        <div class="p-0 px-2 py-3">
                            <div class="flex items-center gap-x-2">
                                <p class="text-[10px] uppercase text-muted-foreground-1">
                                    TPM
                                </p>
                            </div>
                            <div class="mt-1 flex items-center gap-x-2">
                                <h3 class="text-[12px]  font-medium text-foreground">
                                    300
                                </h3>
                            </div>
                        </div>
                    </div>
                    <div class="flex flex-col   rounded-xl">
                        <div class="p-0 px-2 py-3">
                            <div class="flex items-center gap-x-2">
                                <p class="text-[10px] uppercase text-muted-foreground-1">
                                    Win Rate
                                </p>
                            </div>
                            <div class="mt-1 flex items-center gap-x-2">
                                <h3 class="text-[12px]  font-medium text-foreground">
                                    56%
                                </h3>
                            </div>
                        </div>
                    </div>
                    <div class="flex flex-col   rounded-xl">
                        <div class="p-0 px-2 py-3">
                            <div class="flex items-center gap-x-2">
                                <p class="text-[10px] uppercase text-muted-foreground-1">
                                    ROI %
                                </p>
                            </div>
                            <div class="mt-1 flex items-center gap-x-2">
                                <h3 class="text-[12px]  font-medium text-foreground">
                                    10
                                </h3>
                            </div>
                        </div>
                    </div>
                    <div class="flex flex-col   rounded-xl">
                        <div class="p-0 px-2 py-3">
                            <div class="flex items-center gap-x-2">
                                <p class="text-[10px] uppercase text-muted-foreground-1">
                                    ROI (USDC)
                                </p>
                            </div>
                            <div class="mt-1 flex items-center gap-x-2">
                                <h3 class="text-[12px]  font-medium text-foreground">
                                    72,540
                                </h3>
                            </div>
                        </div>
                    </div>
                    <!-- End Card -->


                </div>
                <!-- End Grid -->
            </div>

            <ResizablePanelGroup direction="vertical" class="  min-h-[700px] max-w-md  max-w-screen">
                <ResizablePanel :default-size="70">
                    <div class="">
                        <backtest class="   mt-1" />
                        <!-- <textarea v-if="!dropping" resizeable="false" class=" rounded mt-0 border h-[150px] text-[12px] p-3 sm:p-4 pb-0  block w-full bg-transparent  text-foreground placeholder:text-muted-foreground-1
                                    focus-none outline-none transition-all
                                     disabled:opacity-50 disabled:pointer-events-none 
                                     " placeholder="Drop hi, ₿..."></textarea> -->
                        <!-- <codeEditor class=" min-h-[700px]" :code="dynamicCode" :callback="() => { }" theme="dark" /> -->
                    </div>
                </ResizablePanel>
            </ResizablePanelGroup>




        </div>
    </div>


</template>

<script>
/*

   <ResizablePanel :default-size="0">
                    <div class="h-[0px]">

                        <!---- chart -->
                    </div>
                </ResizablePanel>
                <ResizableHandle />
                <ResizablePanel :default-size="20">
                    <div class="">
                        <!-- backtestLogs.slice(0, 200) -->
                        <logsReader :logs="[]" theme="dark" />
                    </div>
                </ResizablePanel>

                */
import backtest from '@/backtesting/forex.components/backtest.vue';
import {
    ResizableHandle,
    ResizablePanel,
    ResizablePanelGroup,
} from '@/components/ui/resizable'

import logsReader from '../agent.intent.tools/logs-reader.vue';
import codeEditor from '../agent.intent.tools/code-editor.vue';

export default {
    name: "CreateW",
    props: {
        vaults: {
            type: Array,
            default: () => []
        }
    },
    components: {
        backtest,
        ///
        ResizableHandle,
        ResizablePanel,
        ResizablePanelGroup,
        logsReader,
        codeEditor,
    },
    data() {
        return {
            config: {
                symbol: "XAUUSD",
                timeframe: "M15",
                initialBalance: 100,
                minimumVolume: 98.02,
                trendTradingEnabled: true,
                defaultDates: {
                    startDate: "2024-01-03T00:00:00",
                    endDate: "2025-04-28T00:00:00",
                },
                startDate: "2024-01-03T00:00:00",
                endDate: "2025-04-28T00:00:00",
                maxOpenTrades: 1,
                maxDrawdown: 60,
                ui: {
                    showOhlcv: true,
                    showBacktestPlot: true,
                    showTradeChart: true,
                    showTradeStats: true,
                    showTradePerformance: true,
                },
                advanced: {
                    maxDailyDrawdown: 5,
                    profitTarget: 10,
                    newsDistance: 155,
                }
            },
            dynamicCode: `
              


class TStrategy extends DefaultTStrategy {
    constructor(Client, config) {
        super(Client, config);
    }


    // limit orders
    OnOrderBook = (order) => {

    }

    OnTick = (price) => {
        if (!this.state.initialized) return null;
        this.state.ohlcv.push(price);
        let data = [...this.state.ohlcv];
        data = data.map((datum) => {
            return {
                ...datum,
                timestamp: datum.time
            }
        })

        //console.log(data)

        return null;

    }



    calculateTakeProfit = (type, price, symbol, pips) => {
        // gold
        const value = Number((pips * 100 * 0.01).toFixed(5));
        const tp = type === 'BUY' ?
            Number((price + value).toFixed(5)) :
            Number((price - value).toFixed(5));
        return tp;
    };

    calculateStopLoss = (type, price, symbol, pips) => {
        // gold
        const value = Number((pips * 100 * 0.01).toFixed(5));
        const sl =
            type === 'BUY'
                ? Number((price - value).toFixed(5))
                : Number((price + value).toFixed(5));
        return sl;
    };


}




  

      
      
      
      
      
      `,
            nodes: [],
            connections: [],
            marketDataNodes: [
                { id: 'marketData1', name: 'Price Data', type: 'priceData', inputs: [], outputs: [{ id: 'out1', name: 'Price' }] },
                { id: 'marketData2', name: 'Volume Data', type: 'volumeData', inputs: [], outputs: [{ id: 'out1', name: 'Volume' }] },
                { id: 'marketData3', name: 'Order Book', type: 'orderBook', inputs: [], outputs: [{ id: 'out1', name: 'Depth' }] }
            ],
            conditionNodes: [
                { id: 'condition1', name: 'Price Change', type: 'priceChange', inputs: [{ id: 'in1', name: 'Price' }], outputs: [{ id: 'out1', name: 'True' }, { id: 'out2', name: 'False' }], params: { asset: 'SOL', threshold: 4, direction: 'above' } },
                { id: 'condition2', name: 'Volume Spike', type: 'volumeSpike', inputs: [{ id: 'in1', name: 'Volume' }], outputs: [{ id: 'out1', name: 'True' }, { id: 'out2', name: 'False' }], params: { threshold: 200 } },
                { id: 'condition3', name: 'Time-Based', type: 'timeBased', inputs: [], outputs: [{ id: 'out1', name: 'Trigger' }], params: { interval: '1h' } }
            ],
            actionNodes: [
                { id: 'action1', name: 'Buy', type: 'buy', inputs: [{ id: 'in1', name: 'Trigger' }], outputs: [], params: { asset: 'SOL', amount: 100 } },
                { id: 'action2', name: 'Sell', type: 'sell', inputs: [{ id: 'in1', name: 'Trigger' }], outputs: [], params: { asset: 'SOL', amount: 100 } },
                { id: 'action3', name: 'Place Limit Order', type: 'limitOrder', inputs: [{ id: 'in1', name: 'Trigger' }], outputs: [], params: { asset: 'SOL', price: 100, amount: 100, side: 'buy' } }
            ],
            draggedNode: null,
            draggingConnection: null,
            selectedNode: null,
            offsetX: 0,
            offsetY: 0
        };
    },
    methods: {
        onDragStart(event, node) {
            this.draggedNode = JSON.parse(JSON.stringify(node));
            this.draggedNode.id = Date.now().toString();
        },
        onDrop(event) {
            if (this.draggedNode) {
                const canvasRect = this.$refs.canvas.getBoundingClientRect();
                const x = event.clientX - canvasRect.left;
                const y = event.clientY - canvasRect.top;

                this.draggedNode.x = x;
                this.draggedNode.y = y;
                this.nodes.push(this.draggedNode);
                this.draggedNode = null;
            }
        },
        onNodeMouseDown(event, node) {
            event.stopPropagation();
            this.selectedNode = node;
            this.offsetX = event.clientX - node.x;
            this.offsetY = event.clientY - node.y;

            document.addEventListener('mousemove', this.onMouseMove);
            document.addEventListener('mouseup', this.onMouseUp);
        },
        onMouseMove(event) {
            if (this.selectedNode) {
                const canvasRect = this.$refs.canvas.getBoundingClientRect();
                this.selectedNode.x = event.clientX - canvasRect.left - this.offsetX;
                this.selectedNode.y = event.clientY - canvasRect.top - this.offsetY;
                this.updateConnections();
            }
        },
        onMouseUp() {
            this.selectedNode = null;
            document.removeEventListener('mousemove', this.onMouseMove);
            document.removeEventListener('mouseup', this.onMouseUp);
        },
        onPortMouseDown(event, portType, nodeId, portId) {
            event.stopPropagation();
            this.draggingConnection = {
                startNodeId: nodeId,
                startPortId: portId,
                startPortType: portType,
                path: ''
            };

            document.addEventListener('mousemove', this.onConnectionMouseMove);
            document.addEventListener('mouseup', this.onConnectionMouseUp);
        },
        onConnectionMouseMove(event) {
            if (this.draggingConnection) {
                const canvasRect = this.$refs.canvas.getBoundingClientRect();
                const x = event.clientX - canvasRect.left;
                const y = event.clientY - canvasRect.top;

                const startNode = this.nodes.find(n => n.id === this.draggingConnection.startNodeId);
                if (startNode) {
                    const startX = startNode.x + (this.draggingConnection.startPortType === 'output' ? 180 : 0);
                    const startY = startNode.y + 50;
                    this.draggingConnection.path = `M ${startX} ${startY} L ${x} ${y}`;
                }
            }
        },
        onConnectionMouseUp(event) {
            if (this.draggingConnection) {
                // Check if we're dropping on a port
                const canvasRect = this.$refs.canvas.getBoundingClientRect();
                const x = event.clientX - canvasRect.left;
                const y = event.clientY - canvasRect.top;

                // Find the target node and port
                for (const node of this.nodes) {
                    const nodeRect = {
                        left: node.x,
                        top: node.y,
                        right: node.x + 180,
                        bottom: node.y + 200
                    };

                    if (x >= nodeRect.left && x <= nodeRect.right && y >= nodeRect.top && y <= nodeRect.bottom) {
                        // Check if it's a valid port
                        const targetPortType = this.draggingConnection.startPortType === 'output' ? 'input' : 'output';
                        const ports = targetPortType === 'input' ? node.inputs : node.outputs;

                        // Simple port detection (assuming ports are at fixed positions)
                        for (const port of ports) {
                            let portX, portY;
                            if (targetPortType === 'input') {
                                portX = node.x + 10;
                                portY = node.y + 30 + ports.indexOf(port) * 20;
                            } else {
                                portX = node.x + 170;
                                portY = node.y + 30 + ports.indexOf(port) * 20;
                            }

                            if (Math.abs(x - portX) < 10 && Math.abs(y - portY) < 10) {
                                // Create connection
                                this.connections.push({
                                    id: Date.now().toString(),
                                    startNodeId: this.draggingConnection.startNodeId,
                                    startPortId: this.draggingConnection.startPortId,
                                    endNodeId: node.id,
                                    endPortId: port.id,
                                    path: this.generateConnectionPath(
                                        this.draggingConnection.startNodeId,
                                        this.draggingConnection.startPortId,
                                        node.id,
                                        port.id
                                    )
                                });
                                break;
                            }
                        }
                        break;
                    }
                }

                this.draggingConnection = null;
                document.removeEventListener('mousemove', this.onConnectionMouseMove);
                document.removeEventListener('mouseup', this.onConnectionMouseUp);
            }
        },
        generateConnectionPath(startNodeId, startPortId, endNodeId, endPortId) {
            const startNode = this.nodes.find(n => n.id === startNodeId);
            const endNode = this.nodes.find(n => n.id === endNodeId);

            if (!startNode || !endNode) return '';

            const startX = startNode.x + 180; // Output ports on right
            const startY = startNode.y + 30 + startNode.outputs.findIndex(p => p.id === startPortId) * 20;

            const endX = endNode.x; // Input ports on left
            const endY = endNode.y + 30 + endNode.inputs.findIndex(p => p.id === endPortId) * 20;

            // Simple straight line for now
            return `M ${startX} ${startY} L ${endX} ${endY}`;
        },
        updateConnections() {
            for (const connection of this.connections) {
                connection.path = this.generateConnectionPath(
                    connection.startNodeId,
                    connection.startPortId,
                    connection.endNodeId,
                    connection.endPortId
                );
            }
        },
        removeNode(nodeId) {
            // Remove node
            this.nodes = this.nodes.filter(n => n.id !== nodeId);
            // Remove associated connections
            this.connections = this.connections.filter(c =>
                c.startNodeId !== nodeId && c.endNodeId !== nodeId
            );
        },
        saveWorkflow() {
            // Save workflow to local storage or backend
            const workflow = {
                nodes: this.nodes,
                connections: this.connections,
                timestamp: new Date().toISOString()
            };
            localStorage.setItem('tradingWorkflow', JSON.stringify(workflow));
            alert('Workflow saved successfully!');
        },
        deployWorkflow() {
            // Validate workflow
            if (!this.validateWorkflow()) {
                alert('Workflow validation failed. Please check your connections.');
                return;
            }

            // Process workflow into executable format
            const executableWorkflow = this.processWorkflow();

            // Deploy to trading system
            console.log('Deploying workflow:', executableWorkflow);
            alert('Workflow deployed successfully!');
        },
        validateWorkflow() {
            // Basic validation: ensure all nodes have necessary connections
            for (const node of this.nodes) {
                // Check if action nodes have inputs
                if (node.type === 'buy' || node.type === 'sell' || node.type === 'limitOrder') {
                    const hasInput = this.connections.some(c => c.endNodeId === node.id);
                    if (!hasInput) {
                        return false;
                    }
                }

                // Check if condition nodes have inputs
                if (node.type === 'priceChange' || node.type === 'volumeSpike') {
                    const hasInput = this.connections.some(c => c.endNodeId === node.id);
                    if (!hasInput) {
                        return false;
                    }
                }
            }
            return true;
        },
        processWorkflow() {
            // Convert workflow to executable format
            const workflowSteps = [];

            // Create a map of nodes by ID for easy access
            const nodeMap = {};
            this.nodes.forEach(node => {
                nodeMap[node.id] = node;
            });

            // Process connections to build execution flow
            this.connections.forEach(connection => {
                const startNode = nodeMap[connection.startNodeId];
                const endNode = nodeMap[connection.endNodeId];

                if (startNode && endNode) {
                    workflowSteps.push({
                        from: {
                            id: startNode.id,
                            type: startNode.type,
                            params: startNode.params
                        },
                        to: {
                            id: endNode.id,
                            type: endNode.type,
                            params: endNode.params
                        }
                    });
                }
            });

            return workflowSteps;
        }
    }
};
</script>

<style>
/* Custom scrollbar for the form */
::-webkit-scrollbar {
    width: 6px;
}

::-webkit-scrollbar-track {
    background: transparent;
}

::-webkit-scrollbar-thumb {
    background: #555;
    border-radius: 3px;
}

::-webkit-scrollbar-thumb:hover {
    background: #777;
}

/* Fade in animation */
@keyframes fadeIn {
    from {
        opacity: 0;
        transform: translateY(-10px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}

/* Blob animation */
@keyframes blob {
    0% {
        transform: translate(0px, 0px) scale(1);
    }

    33% {
        transform: translate(30px, -50px) scale(1.1);
    }

    66% {
        transform: translate(-20px, 20px) scale(0.9);
    }

    100% {
        transform: translate(0px, 0px) scale(1);
    }
}

.animate-blob {
    animation: blob 7s infinite;
}

.animation-delay-2000 {
    animation-delay: 2s;
}

.animation-delay-4000 {
    animation-delay: 4s;
}

.animate-fadeIn {
    animation: fadeIn 0.3s ease-out forwards;
}

/* Canvas styles */
.canvas {
    background-color: #111827;
    background-image:
        linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px);
    background-size: 20px 20px;
}
</style>