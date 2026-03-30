<template>
    <div class="hero-privacy">

    </div>
</template>

<script>
export default {
    name: "Send0PrivacyHero",

    mounted() {
        this.loop()
    },

    methods: {
        loop() {
            const token = this.$refs.token

            // Reset
            token.setAttribute("transform", "translate(150 150)")
            token.style.opacity = 1
            token.style.filter = "none"

            // Step 1: move into fog
            setTimeout(() => {
                token.style.transition = "transform 1.6s ease"
                token.setAttribute("transform", "translate(400 150)")
            }, 300)

            // Step 2: disappear
            setTimeout(() => {
                token.style.transition = "opacity 0.5s ease, filter 0.5s ease"
                token.style.opacity = 0
                token.style.filter = "blur(4px)"
            }, 1900)

            // Step 3: reappear from fog
            setTimeout(() => {
                token.style.transition = "none"
                token.setAttribute("transform", "translate(400 150)")
                token.style.opacity = 0
                token.style.filter = "blur(4px)"
            }, 3000)

            setTimeout(() => {
                token.style.transition = "opacity 0.4s ease, filter 0.4s ease"
                token.style.opacity = 1
                token.style.filter = "none"
            }, 3300)

            // Step 4: move to receiver
            setTimeout(() => {
                token.style.transition = "transform 1.4s ease"
                token.setAttribute("transform", "translate(650 150)")
            }, 3600)

            // Loop
            setTimeout(this.loop, 5500)
        }
    }
}
</script>

<style scoped>
.hero-privacy {
    display: flex;
    justify-content: center;
}

.svg {
    width: 100%;
    max-width: 900px;
}

/* Wallets */
.wallet rect {
    fill: #f3f4f6;
}

.wallet text {
    font-size: 13px;
    fill: #111827;
    text-anchor: middle;
}

/* Fog */
.fog {
    fill: #e5e7eb;
    opacity: 0.9;
}

.fog.soft {
    opacity: 0.6;
}

/* Token */
.token circle {
    fill: #2775ca;
    /* USDC blue */
}

.token text {
    fill: white;
    font-size: 8px;
    text-anchor: middle;
}
</style>