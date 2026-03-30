<script setup lang="ts">
import { useCompletion } from '@ai-sdk/vue'
import { Message, MessageContent, MessageResponse } from '@/components/ai-elements/message'

//const { messages } = useChat()

const { } = useCompletion();


const messages =[
    {
        role:'..',
        parts:[
            {
                type: 'text',
                text:'...'
            },
            {
                type: 'text',
                text:'...'
            }

        ]
    }
]
</script>

<template>
  <div>---
    <Message
      v-for="(msg, index) in messages"
      :key="index"
      :from="msg.role"
    >
      <MessageContent>
        <template
          v-for="(part, i) in msg.parts"
        >
          <MessageResponse
            v-if="part.type === 'text'"
            :key="`${msg.role}-${i}`"
          >
            {{ part.text }}
          </MessageResponse>
        </template>
      </MessageContent>
    </Message>
  </div>
</template>
