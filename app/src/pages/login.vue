<template>

  <div :class="PATTERNS.P4" class="  rounded-md select-none  h-screen overflow-hidden">


  </div>

</template>
<script>


export default {
  watch: {
    '$route': function (newRoute, oldRoute) {
      if (newRoute.params.mint !== oldRoute.params.mint) {
        setTimeout(async () => {
          console.log('Route parameter changed:', newRoute.params.mint);
          // this.updateView( newRoute.params.mint )
          this.loadMint(newRoute.params.mint);
        }, 50)
      }
    },
    wallet: {
      handler(newWallet) {
        //this.themeStateStore.setTheme(newTheme);
        this.wallet = newWallet;
      },
      immediate: true
    },
    theme: {
      handler(newTheme) {
        // Update color classes
        document.documentElement.classList.toggle('dark', newTheme === 'dark')
        this.themeStateStore.setTheme(newTheme);
      },
      immediate: true
    }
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
