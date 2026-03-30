<template>
    <div class="bg-columns px-3 py-2">
        <div class="text-[11px] text-ui-neutral-300 leading-relaxed flex items-center gap-2 font-mono">
            <span>{{ text }}</span>
            <span class="inline-flex h-[10px] w-[10px] bg-accent/60 thinking-bar"></span>
        </div>
    </div>
</template>

<script>
export default {
    props: {
        text: {
            type: String,
            default: 'Thinking...'
        }
    }
}
</script>

<style scoped>
.thinking-bar {
    animation: thinking-slide 1.1s infinite ease-in-out;
    opacity: 0.6;
}

@keyframes thinking-slide {
    0%, 100% {
        transform: translateX(0);
        opacity: 0.35;
    }
    50% {
        transform: translateX(6px);
        opacity: 0.9;
    }
}
</style>
