<template>

    <div class="relative envelope-card">
        <!-- Envelope body -->
        <svg viewBox="0 0 360 180" class="w-full h-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
            <!-- Background -->
            <path d="M12 20
         Q12 8 24 8
         H336
         Q348 8 348 20
         V160
         Q348 172 336 172
         H24
         Q12 172 12 160
         Z" class="fill-white dark:fill-neutral-900" />

            <!-- Curved flap -->
            <path d="M24 28
         Q180 92 336 28" class="stroke-neutral-300 dark:stroke-neutral-700" stroke-width="1.5" fill="none" />

            <!-- Right-side seam -->
            <path d="M320 20 V160" class="stroke-neutral-200 dark:stroke-neutral-700" stroke-dasharray="3 4"
                stroke-width="1" />

            <!-- Open clip notch -->
            <path d="M330 80
         Q350 90 330 100" class="stroke-neutral-300 dark:stroke-neutral-600" stroke-width="1.5" fill="none" />
        </svg>

        <!-- Content -->
        <div class="absolute inset-0 p-5 flex flex-col justify-center">
            <p class="text-xs text-neutral-400">TRANSFER</p>
            <p class="text-sm font-medium text-neutral-800 dark:text-neutral-100">
                250 USDC sent
            </p>
            <p class="text-xs text-neutral-500 mt-1">
                Awaiting claim
            </p>
        </div>
    </div>


    <div class="relative envelope-card">
        <svg viewBox="0 0 360 180" class="w-full h-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
            <!-- Envelope body -->
            <path d="M12 20
         Q12 8 24 8
         H336
         Q348 8 348 20
         V160
         Q348 172 336 172
         H24
         Q12 172 12 160
         Z" class="fill-white dark:fill-neutral-900" />

            <!-- Side-opening curved flap (RIGHT) -->
            <path d="M300 20
         Q340 90 300 160" class="stroke-neutral-300 dark:stroke-neutral-700" stroke-width="1.6" fill="none" />

            <!-- Inner fold hint -->
            <path d="M290 28
         Q325 90 290 152" class="stroke-neutral-200 dark:stroke-neutral-700" stroke-width="1" stroke-dasharray="3 4"
                fill="none" />

            <!-- Open clip notch -->
            <path d="M340 70
         Q355 90 340 110" class="stroke-neutral-300 dark:stroke-neutral-600" stroke-width="1.6" fill="none" />
        </svg>

        <!-- Content -->
        <div class="absolute inset-0 p-5 flex flex-col justify-center pr-10">
            <p class="text-xs text-neutral-400">PRIVATE TRANSFER</p>
            <p class="text-sm font-medium text-neutral-800 dark:text-neutral-100">
                250 USDC
            </p>
            <p class="text-xs text-neutral-500 mt-1">
                Awaiting claim
            </p>
        </div>
    </div>


    <div class="relative envelope-card">
        <svg viewBox="0 0 360 180" class="w-full h-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
            <!-- Envelope body -->
            <path d="M12 20
         Q12 8 24 8
         H336
         Q348 8 348 20
         V160
         Q348 172 336 172
         H24
         Q12 172 12 160
         Z" class="fill-white dark:fill-neutral-900" />

            <!-- MAIN side-opening curved seam (faces LEFT now) -->
            <path d="M320 20
         Q280 90 320 160" class="stroke-neutral-300 dark:stroke-neutral-700" stroke-width="1.6" fill="none" />

            <!-- STRAIGHT inner fold / structure line -->
            <line x1="300" y1="24" x2="300" y2="156" class="stroke-neutral-200 dark:stroke-neutral-700" stroke-width="1"
                stroke-dasharray="3 4" />

            <!-- Open clip notch -->
            <path d="M340 70
         Q355 90 340 110" class="stroke-neutral-300 dark:stroke-neutral-600" stroke-width="1.6" fill="none" />
        </svg>

        <!-- Content -->
        <div class="absolute inset-0 p-5 pr-12 flex flex-col justify-center">
            <p class="text-xs text-neutral-400">PRIVATE TRANSFER</p>
            <p class="text-sm font-medium text-neutral-800 dark:text-neutral-100">
                250 USDC
            </p>
            <p class="text-xs text-neutral-500 mt-1">
                Awaiting claim
            </p>
        </div>
    </div>

</template>