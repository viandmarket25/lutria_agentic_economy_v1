<template>
  <section class="relative overflow-hidden bg-stone-100 text-stone-900">
    <div class="pointer-events-none absolute inset-0 opacity-[0.05] mix-blend-multiply">
      <div class="absolute inset-0 grain"></div>
    </div>

    <div class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
      

      <div class="overflow-y-scroll grid grid-cols-1 gap-5 md:grid-cols-1 xl:grid-cols-1 ">
      
        

   

        <article class="">


          <div class="mt-6 flex items-center justify-center rounded-lg bg-stone-50/60 p-4">
            <svg viewBox="0 0 360 185" class="h-auto w-full max-w-[320px]" aria-hidden="true">
              <defs>
                <pattern id="ticketDots" width="5" height="5" patternUnits="userSpaceOnUse">
                  <circle cx="1.1" cy="1.1" r="0.7" fill="#57534e" opacity="0.28" />
                </pattern>
              </defs>

              <g transform="translate(45 25) rotate(-11 120 70)">
                <path d="M20 18 H225 L244 38 V120 L225 140 H20 C26 130 26 114 20 104 C14 94 14 80 20 70 C26 60 26 44 20 34 Z" fill="#fafaf9" stroke="#292524" stroke-width="1.6" />
                <rect x="22" y="88" width="74" height="52" fill="url(#ticketDots)" />
                <line x1="102" y1="18" x2="102" y2="140" stroke="#a8a29e" stroke-width="1.2" stroke-dasharray="4 5" />

                <text x="123" y="46" font-size="10" font-family="monospace" fill="#44403c" letter-spacing="1.7">ALLOWANCE PASS</text>
                <text x="122" y="72" font-size="17" font-family="monospace" fill="#1c1917">daily cap</text>
                <text x="122" y="92" font-size="11" font-family="monospace" fill="#78716c">approved scope</text>
                <text x="122" y="109" font-size="11" font-family="monospace" fill="#78716c">threshold</text>
                <text x="122" y="126" font-size="11" font-family="monospace" fill="#78716c">revoke</text>

                <circle cx="76" cy="55" r="18" fill="none" stroke="#292524" stroke-width="1.5" />
                <path d="M64 55 l8 8 l16 -18" fill="none" stroke="#292524" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
              </g>
            </svg>
          </div>
        </article> 

        <article class=" xl:row-span-2">
       

          <div class="mt-6 flex min-h-[320px] items-center justify-center rounded-lg bg-stone-50/60 p-4 sm:min-h-[380px]">
            <svg viewBox="0 0 360 320" class="h-auto w-full max-w-[320px]" aria-hidden="true">
              <defs>
                <pattern id="puzzleDots" width="5" height="5" patternUnits="userSpaceOnUse">
                  <circle cx="1.2" cy="1.2" r="0.75" fill="#44403c" opacity="0.3" />
                </pattern>
              </defs>

              <g transform="translate(30 130)">
                <path d="M0 0 H100 C100 -18 128 -18 128 0 H200 V60 C182 60 182 88 200 88 V150 H126 C126 132 100 132 100 150 H0 V88 C18 88 18 60 0 60 Z" fill="#fafaf9" stroke="#44403c" stroke-width="1.6" />
                <rect x="0" y="76" width="96" height="74" fill="url(#puzzleDots)" opacity="0.8" />
              </g>

              <g transform="translate(186 130)">
                <path d="M0 0 H108 C108 -18 134 -18 134 0 H174 V54 C156 54 156 82 174 82 V150 H108 C108 132 82 132 82 150 H0 V98 C18 98 18 70 0 70 Z" fill="#f5f5f4" stroke="#44403c" stroke-width="1.6" />
              </g>

              <g transform="translate(178 40) rotate(-42 60 55)">
                <path d="M0 0 H70 C70 -15 92 -15 92 0 H140 V46 C125 46 125 68 140 68 V118 H88 C88 103 66 103 66 118 H0 V72 C15 72 15 50 0 50 Z" fill="url(#puzzleDots)" stroke="#44403c" stroke-width="1.6" />
              </g>

              <text x="86" y="214" text-anchor="middle" font-size="10" font-family="monospace" fill="#44403c" letter-spacing="1.6">TREASURY</text>
              <text x="232" y="214" text-anchor="middle" font-size="10" font-family="monospace" fill="#44403c" letter-spacing="1.6">AGENT RUNTIME</text>
              <text x="250" y="79" text-anchor="middle" font-size="10" font-family="monospace" fill="#44403c" letter-spacing="1.6">EXTERNAL SERVICES</text>

              <path d="M155 178 C170 168, 176 168, 190 178" fill="none" stroke="#44403c" stroke-width="1.6" />
              <path d="M216 122 C212 139, 203 151, 194 160" fill="none" stroke="url(#puzzleAccent)" stroke-width="1.6" />

              <defs>
                <linearGradient id="puzzleAccent" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stop-color="#8b5cf6" stop-opacity="0.9" />
                  <stop offset="100%" stop-color="#10b981" stop-opacity="0.9" />
                </linearGradient>
              </defs>

              <circle cx="194" cy="160" r="4" fill="#10b981" />
              <circle cx="174" cy="177" r="3.5" fill="#8b5cf6" />
            </svg>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup>
// Self-contained landing page feature section for an agentic economy product.
</script>

<style scoped>
.grain {
  background-image:
    radial-gradient(circle at 20% 30%, rgba(0, 0, 0, 0.08) 0.6px, transparent 0.8px),
    radial-gradient(circle at 80% 60%, rgba(0, 0, 0, 0.06) 0.6px, transparent 0.8px),
    radial-gradient(circle at 40% 80%, rgba(0, 0, 0, 0.05) 0.6px, transparent 0.8px);
  background-size: 18px 18px, 24px 24px, 20px 20px;
}

.feature-card {
  position: relative;
  overflow: hidden;
  border-radius: 0.75rem;
  border: 1px solid rgba(68, 64, 60, 0.75);
  background: linear-gradient(to bottom, rgba(250, 250, 249, 0.96), rgba(245, 245, 244, 0.96));
  padding: 1.25rem;
  box-shadow: 0 1px 0 rgba(28, 25, 23, 0.32), 0 6px 18px rgba(28, 25, 23, 0.04);
}

.feature-card::before {
  content: '';
  position: absolute;
  inset: 0;
  pointer-events: none;
  background:
    linear-gradient(to bottom, rgba(255, 255, 255, 0.25), transparent 18%),
    radial-gradient(circle at top left, rgba(255, 255, 255, 0.4), transparent 36%);
}

.feature-header {
  position: relative;
  z-index: 1;
}

.feature-kicker {
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace;
  font-size: 0.73rem;
  line-height: 1rem;
  letter-spacing: 0.18em;
  color: rgb(68 64 60);
}

.feature-title {
  margin-top: 0.85rem;
  max-width: 18rem;
  font-size: 1.32rem;
  line-height: 1.4rem;
  font-weight: 500;
  letter-spacing: -0.03em;
  color: rgb(28 25 23);
}

.feature-copy {
  margin-top: 0.9rem;
  max-width: 27rem;
  font-size: 0.96rem;
  line-height: 1.55rem;
  color: rgb(87 83 78);
}

.feature-divider {
  margin-top: 1rem;
  height: 1px;
  width: 100%;
  background: linear-gradient(to right, rgba(120, 113, 108, 0.55), rgba(120, 113, 108, 0.15), transparent);
}

@media (min-width: 640px) {
  .feature-card {
    padding: 1.45rem;
  }

  .feature-title {
    font-size: 1.45rem;
    line-height: 1.55rem;
  }
}
</style>