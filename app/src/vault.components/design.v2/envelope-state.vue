<template>
    <div class="relative envelope-card" :class="envelopeStateClass" @click="handleOpen">
        <!-- SVG Envelope -->
        <svg viewBox="0 0 360 180" class="w-full h-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
            <!-- Body -->
            <path d="M12 20
           Q12 8 24 8
           H336
           Q348 8 348 20
           V160
           Q348 172 336 172
           H24
           Q12 172 12 160
           Z" class="envelope-body" />

            <!-- Main curved opening seam (RIGHT → LEFT) -->
            <path class="seam" d="M320 20 Q280 90 320 160" stroke-width="1.6" fill="none" />

            <!-- Straight internal fold -->
            <line x1="300" y1="24" x2="300" y2="156" class="fold" stroke-width="1" stroke-dasharray="3 4" />

            <!-- Open notch -->
            <path d="M340 70 Q355 90 340 110" class="notch" stroke-width="1.6" fill="none" />
        </svg>

        <!-- Content -->
        <div class="absolute inset-0 p-5 pr-12 flex flex-col justify-center envelope-content">
            <span class="text-[11px] uppercase tracking-wide text-neutral-400">
                {{ label }}
            </span>

            <span class="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                {{ amount }} {{ token }}
            </span>

            <span class="text-xs text-neutral-500 mt-1">
                {{ subtitle }}
            </span>
        </div>
    </div>
</template>

<script>

export default {
    name: "EnvelopePaymentCard",
    props: {
        amount: { type: Number, required: true },
        token: { type: String, default: "USDC" },
        status: {
            type: String,
            default: "sealed", // sealed | ready | opened
        },
    },
    computed: {
        envelopeStateClass() {
            return {
                "envelope-sealed": this.status === "sealed",
                "envelope-ready": this.status === "ready",
                "envelope-opened": this.status === "opened",
            };
        },
        label() {
            if (this.status === "opened") return "TRANSFER CLAIMED";
            if (this.status === "ready") return "TRANSFER RECEIVED";
            return "PRIVATE TRANSFER";
        },
        subtitle() {
            if (this.status === "opened") return "Funds settled";
            if (this.status === "ready") return "Tap to open";
            return "Awaiting claim";
        },
    },
    methods: {
        handleOpen() {
            if (this.status === "ready") {
                this.$emit("claim");
            }
        },
    },
};

</script>

<style>
.envelope-card {
    max-width: 420px;
    border-radius: 18px;
    cursor: pointer;
    transition: transform 0.2s ease, box-shadow 0.2s ease;
    filter: drop-shadow(0 8px 18px rgba(0, 0, 0, 0.06));
}

.envelope-card:hover {
    transform: translateY(-2px);
}

/* SVG colors */
.envelope-body {
    fill: white;
}

.seam {
    stroke: #cbd5e1;
    transition: stroke-dashoffset 0.6s ease, opacity 0.4s ease;
}

.fold {
    stroke: #e5e7eb;
}

.notch {
    stroke: #cbd5e1;
}

/* Ready (received) */
.envelope-ready .seam {
    animation: seamPulse 2s ease-in-out infinite;
}

/* Opened (claimed) */
.envelope-opened .seam {
    stroke-dasharray: 180;
    stroke-dashoffset: 180;
    opacity: 0;
}

.envelope-opened .envelope-content {
    transform: translateX(16px);
    opacity: 0.85;
}

.envelope-content {
    transition: transform 0.4s ease, opacity 0.3s ease;
}

/* Pulse */
@keyframes seamPulse {

    0%,
    100% {
        stroke-opacity: 0.5;
    }

    50% {
        stroke-opacity: 1;
    }
}

/* Dark mode */
.dark .envelope-body {
    fill: #0a0a0a;
}

.dark .seam,
.dark .notch {
    stroke: #525252;
}

.dark .fold {
    stroke: #404040;
}
</style>