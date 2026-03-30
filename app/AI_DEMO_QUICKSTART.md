# AI Agent Demo - Quick Start

## 🚀 Three Ways to Test

### Option 1: Standalone HTML (Easiest!)

Open `ai-demo.html` directly in your browser:

```bash
# Just double-click the file or:
open ai-demo.html
```

This works immediately with no build step! It includes:
- ✅ All AI components inline
- ✅ Mock backend built-in
- ✅ Full streaming support
- ✅ No dependencies needed

### Option 2: Vue Component (In Your App)

Use the `AIDemo.vue` component:

```vue
<template>
  <AIDemo />
</template>

<script setup>
import AIDemo from '@/components/ai/AIDemo.vue'
</script>
```

Or add to your router:

```javascript
{
  path: '/ai-demo',
  component: () => import('@/views/AIAgentDemo.vue')
}
```

Then visit: `http://localhost:5173/ai-demo`

### Option 3: Use Individual Components

Import and use the AI components directly:

```vue
<template>
  <div class="h-screen flex flex-col">
    <div class="flex-1 overflow-y-auto p-4 space-y-4">
      <AIMessage
        v-for="message in messages"
        :key="message.id"
        :message="message"
      />
    </div>
    <AIInput @send="handleSend" :disabled="isStreaming" />
  </div>
</template>

<script setup>
import { AIMessage, AIInput } from '@/components/ai'
import { ref } from 'vue'

const messages = ref([])
const isStreaming = ref(false)

const handleSend = (content) => {
  // Your logic here
}
</script>
```

## 🎯 What to Try

Once the demo is running, try these messages:

| Message | What Happens |
|---------|-------------|
| "Check SOL price" | Shows market analysis with reasoning, tool calls, and decision |
| "Analyze market trends" | Displays technical analysis with indicators |
| "Should I buy now?" | Provides trading recommendation |
| "Show me vault performance" | Shows vault metrics |
| Any other message | Shows help text with capabilities |

## 📦 Files Created

```
Root:
├── ai-demo.html                          ← Open this in browser!

src/components/ai/:
├── AIDemo.vue                            ← Standalone demo component
├── AIConversation.vue                    ← Full conversation controller
├── AIMessage.vue                         ← Message container
├── AIText.vue                            ← Text streaming
├── AIReasoning.vue                       ← Collapsible reasoning
├── AIToolCall.vue                        ← Tool execution
├── AIToolResult.vue                      ← Tool results
├── AIDecision.vue                        ← Decision display
├── AIStep.vue                            ← Step grouping
├── AIInput.vue                           ← User input
└── index.js                              ← Exports

src/views/:
└── AIAgentDemo.vue                       ← Demo page
```

## 🎨 Features Demonstrated

### 1. Streaming Text
Watch text appear token by token, just like ChatGPT

### 2. Collapsible Reasoning
Click "Reasoning" to expand/collapse the agent's thinking process

### 3. Tool Execution
See tools being called with:
- Running spinner
- Success checkmark
- Arguments displayed
- Results formatted

### 4. Decision Highlights
Final decisions are highlighted with:
- Green for BUY
- Red for SELL
- Asset and amount displayed

### 5. Message Types
- User messages (right-aligned, blue)
- Assistant messages (left-aligned, dark)
- Steps with reasoning + tools
- Text responses
- Decisions

## 🔧 How It Works

### Stream Event Flow

```
User sends message
    ↓
Backend streams events:
    ↓
{"type": "message_start"}
{"type": "reasoning", "content": "..."}
{"type": "tool_call", "name": "fetch_price", "args": {...}}
{"type": "tool_result", "name": "fetch_price", "result": {...}}
{"type": "token", "value": "The"}
{"type": "token", "value": " market"}
{"type": "decision", "action": "BUY", ...}
{"type": "message_end"}
    ↓
UI updates in real-time
```

### Mock Backend

The demo includes a built-in mock backend that:
- Intercepts fetch calls to `/api/agent/chat`
- Returns realistic streaming responses
- Simulates 80ms delay per event
- Handles different message types

## 🎬 Quick Demo

1. **Open `ai-demo.html` in your browser**
2. **Type**: "Check SOL price"
3. **Watch**:
   - Reasoning block appears (collapsed)
   - Tool calls execute with spinners
   - Results show up
   - Text streams in
   - Decision highlights at the end

## 🔌 Connect to Real Backend

To use with a real API, update the fetch URL:

```javascript
// In AIDemo.vue or your component
const response = await fetch('https://your-api.com/chat', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ message: userContent })
})
```

And remove the mock backend setup:

```javascript
// Remove this:
onMounted(() => {
  setupMockBackend()
})
```

## 📝 Backend Requirements

Your backend should:
1. Accept POST requests with `{ message: string }`
2. Return `Content-Type: application/json`
3. Use `Transfer-Encoding: chunked`
4. Stream newline-delimited JSON events

Example event:
```json
{"type": "token", "value": "Hello"}
```

## 🐛 Troubleshooting

### Nothing appears?
- Check browser console for errors
- Make sure you're using a modern browser (Chrome, Firefox, Safari)
- Try opening `ai-demo.html` first (simplest test)

### Streaming not working?
- The mock backend is built-in, should work immediately
- Check console for fetch errors
- Verify you're not blocking the event loop

### Components not found?
- Make sure all files are in `src/components/ai/`
- Check import paths match your project structure
- Verify Vue 3 is installed

## 💡 Next Steps

1. **Test the demo** - Open `ai-demo.html` and try it out
2. **Integrate** - Add `AIDemo.vue` to your app
3. **Customize** - Modify components for your needs
4. **Connect** - Hook up to your real backend
5. **Deploy** - Ship it!

## 🎉 That's It!

You now have a fully functional AI agent interface with:
- ✅ Real-time streaming
- ✅ Collapsible reasoning
- ✅ Tool execution visualization
- ✅ Decision highlights
- ✅ Mock backend for testing
- ✅ Production-ready components

**Start with `ai-demo.html` - it works right now!**
