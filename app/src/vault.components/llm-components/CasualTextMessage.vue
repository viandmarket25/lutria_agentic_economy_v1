<template>
    <div class="  px-0 py-2">
        <div class="text-[12px] text-ui-neutral-300 leading-relaxed">
            {{ text }}
            <span v-if="streaming"
                class="inline-block w-2  h-[12px] align-middle bg-ui-neutral-300 animate-pulse ml-1"></span>
        </div>
    </div>
</template>

<script>
export default {
    props: {
        text: {
            type: String,
            default: 'Got it. I will keep risk low and confirm before executing.'
        },
        streaming: {
            type: Boolean,
            default: false
        }
    }
}
</script>
