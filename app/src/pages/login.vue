<template>

  <div  class="top-0 left-0 w-full fixed   select-none  h-screen overflow-hidden">
 <div  class="  mb-10   w-full  lg:max-w-full lg:mx-auto p-0 ">
      <!--  h-[calc(100vh-0.5rem)]  Column Grid   grid grid-cols-1 md:grid-cols-3  divide-x divide-x-theme-lux  -->
      <div class="  ">
        <!--  overflow-y-scroll Pair info Column border   md:rounded-xl  lg:rounded-xl     border-l  overflow-hidden -->
        <!-- ========== FOOTER ========== v-if="activeTab !== 'create-agent'" bg-columns z-50  border-t  -->
        <footer  class="  z-50 font-mono bottom-0 fixed w-[calc(100vw)]  px-1 px-0  lg:px-1">
          <div
            class=" px-1 lg:px-3 rounded-md  border py-1 pb-2 lg:pb-4 lg:py-2  border-[#404040] ">
            <div class="  flex flex-wrap justify-between items-center gap-2">
              <div>
                <p class="text-[10.5px] text-gray-600 dark:text-neutral-400">
                  <span class=" opacity-60 ">
                  </span> <span class="   ">
                    2026
                  </span>
                  Lutria.xyz
                </p>
              </div>
              <!-- End Col -->
              <!-- List hidden lg:block -->
              <ul class=" flex flex-wrap items-center">
                <li class="inline-block pe-2 text-xs">
                  <a class="text-[11px] text-gray-500 underline hover:text-gray-800 hover:decoration-2 focus:outline-hidden focus:decoration-2 dark:text-neutral-500 dark:hover:text-neutral-400"
                    href="#">
                    Privacy
                  </a>
                </li>
                <li class="inline-block pe-2 text-xs">
                  <a class="text-[11px] text-gray-500 underline hover:text-gray-800 hover:decoration-2 focus:outline-hidden focus:decoration-2 dark:text-neutral-500 dark:hover:text-neutral-400"
                    href="#">
                    Github
                  </a>
                </li>
              </ul>
              <!-- End List -->
            </div>
          </div>
        </footer>
        <!-- ========== END FOOTER ========== -->

      </div>
    </div>
  </div>

</template>
<script>


export default {
  watch: {
    
    // theme: {
    //   handler(newTheme) {
    //     // Update color classes
    //     document.documentElement.classList.toggle('dark', newTheme === 'dark')
    //     this.themeStateStore.setTheme(newTheme);
    //   },
    //   immediate: true
    // }
  },
  props: {
    tokenx: {
      type: Object,
      required: false,
    }
  },

  beforeUnmount() {
    this.stopTyping();
  }
};
</script>

<style scoped></style>
