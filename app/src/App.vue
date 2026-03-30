<template>

  <!-- border border-theme-layout bg-layout
    style="
      background-image:
        repeating-linear-gradient(22.5deg, transparent, transparent 2px, rgba(75, 85, 99, 0.06) 2px, rgba(75, 85, 99, 0.06) 3px, transparent 3px, transparent 8px),
        repeating-linear-gradient(67.5deg, transparent, transparent 2px, rgba(107, 114, 128, 0.05) 2px, rgba(107, 114, 128, 0.05) 3px, transparent 3px, transparent 8px),
        repeating-linear-gradient(112.5deg, transparent, transparent 2px, rgba(55, 65, 81, 0.04) 2px, rgba(55, 65, 81, 0.04) 3px, transparent 3px, transparent 8px),
        repeating-linear-gradient(157.5deg, transparent, transparent 2px, rgba(31, 41, 55, 0.03) 2px, rgba(31, 41, 55, 0.03) 3px, transparent 3px, transparent 8px)
      
    "

    style="
      background-image:
       repeating-linear-gradient(190.5deg, transparent, transparent 2px, rgba(107, 114, 128, 0.05) 2px, rgba(107, 114, 128, 0.05) 3px, transparent 3px, transparent 8px),
        repeating-linear-gradient(112.5deg, transparent, transparent 2px, rgba(55, 65, 81, 0.04) 2px, rgba(55, 65, 81, 0.04) 3px, transparent 3px, transparent 8px),
        repeating-linear-gradient(157.5deg, transparent, transparent 2px, rgba(31, 41, 55, 0.03) 2px, rgba(31, 41, 55, 0.03) 3px, transparent 3px, transparent 8px)
      
    "
    -->
  <div>

    <Toaster :expand="true" position="top-center" :toastOptions="{
      style: { background: '#111111' },
      class: 'my-toast',
      descriptionClass: 'my-toast-description'
    }" theme="dark" />
    <!-- bg-layout -->

    <main class="  rounded-md select-none h-screen  overflow-hidden ">

      <RouterView />

    </main>

  </div>

</template>

<script>
import authToken from "./lib/authorized-user"
import { Toaster, toast } from 'vue-sonner'
import '@/css/sonner-style.css'
import { themeStore } from "@/stores/theme.js";
import { useChartStore } from '@/stores/chart'
import { RouterLink, RouterView } from 'vue-router'
import { useCustomToasts } from '@/composables/useCustomToasts'
//import { PhantomWalletAdapter } from '@solana/wallet-adapter-phantom'
import { ref } from 'vue'

export default {
  name: 'App',
  watch: {
    // Watch the route parameter (e.g., 'id')
    '$route': function (newRoute, oldRoute) {
      if (newRoute.params.mint !== oldRoute.params.mint) {
        setTimeout(() => {
          console.log('Route parameter changed:', newRoute.params.mint);
          this.updateView(newRoute.params.mint)
        }, 50)
      }
    },
    theme: {
      handler(newTheme) {
        // Update color classes
        //alert(newTheme)
        document.documentElement.classList.toggle('dark', newTheme === 'dark')
        this.chartStore.setTheme(newTheme)
        this.themeStateStore.setTheme(newTheme);
      },
      immediate: true
    }
  },
  components: {

    Toaster,
    RouterLink,
    RouterView,


  },
  data() {
    return {
      token: authToken.authUserPass,
      chartStore: useChartStore(),
      themeStateStore: themeStore(),
      theme: 'light',
      toast: toast,
      toastSuccess: toast,
      toastError: toast,
      toastWarning: toast,
      toastPromise: toast,
      customToasts: useCustomToasts(),
    }
  },
  async mounted() {
    // Initialize Phantom wallet adapter with auto-connect

    const promise = () => new Promise((resolve) => setTimeout(resolve, 2000));
    this.toastSuccess = this.toast.success;
    this.toastError = this.toast.error;
    this.toastWarning = this.toast.warning;
    // this.toastPromise = this.toast.promise(promise, {
    //   loading: 'Loading...',
    //   success: (data) => {
    //     return `${data.name} successful`;
    //   },
    //   error: (data) => 'Error',
    // });



    this.emitter.on('*', async (type, event) => {
      console.log(event)
      switch (type) {
        case 'alert':
          // :::::::::: compose alert
          this.toastSuccess(event.title, {
            //  description: event.description,
            /*
            action: {
              label: 'Undo',
              onClick: () => console.log('Undo'),
            },
            */
          })
          break;
        case 'alert-warn':
          // :::::::::: compose alert
          this.toastWarning(event.title, {
            //  description: event.description,

            action: {
              label: 'Undo',
              onClick: () => console.log('Undo'),
            },

          })
          break;
        case 'alert-error':
          // :::::::::: compose alert
          this.toastError(event.title, {
            title: event.title,
            description: event.description,
            /*
            action: {
              label: 'Undo',
              onClick: () => console.log('Undo'),
            },
            */
          })
          break;
        // Custom deposit/withdrawal toasts
        case 'deposit-loading':
          this.customToasts.showDepositToast.loading(event)
          break;
        case 'deposit-success':
          this.customToasts.showDepositToast.success(event)
          break;
        case 'deposit-error':
          this.customToasts.showDepositToast.error(event)
          break;
        case 'withdrawal-loading':
          this.customToasts.showWithdrawalToast.loading(event)
          break;
        case 'withdrawal-success':
          this.customToasts.showWithdrawalToast.success(event)
          break;
        case 'withdrawal-error':
          this.customToasts.showWithdrawalToast.error(event)
          break;
        default:
          //console.log('incoming worker message')
          break;
        //throw 'no aTopic on incoming message to ChromeWorker';
      }
    })

    if (this.token) {
      console.log('authorizing')
      const authx = await this.QSignal.authorize(this.token);
      authx.value ? this.authorized = true : this.authorized = false;
      console.log('authorizing done in App ✅ ')
      //console.log( authx, this.authorized ) 
      //this.$router.push("/app");
      // this.$router.replace("/app");
      //  this.$forceUpdate();
      // get algos
      //await this.StoreSignal.buildStores(); 


      return new Promise((resolve, reject) => {
        console.log('retrieving algos in app.vue')
        this.QSignal.retrieve('strategies', {
          topic: 'strategies',
          data: {
            text: ' ',
            config: null,
          },
        }, (data) => {
          //console.log(data)
          const strategies = data.data.strategies.map((strategy) => {
            return {
              ...strategy
            }
          })
          console.log('stategies: ', strategies)
          // save to indexedDB
          this.StoreSignal.feedback('save/algos', {
            topic: 'save/algos',
            data: {
              text: '',
              algos: strategies,
            },
          }, (data) => {
            // console.log('data: ',data) // data.data
          })
          resolve(0)
        })

      })



    } else {
      return new Promise(async (resolve, reject) => {
        console.log('retrieving auth id in app.vue')
        await this.QSignal.retrieve('auth-id', {
          topic: 'auth-id',
          data: {
            text: ' ',
            config: null,
          },
        }, (data) => {
          const auth_data = JSON.parse(data.data).data;
          console.log('auth id response >>>>>>>>.', data, auth_data);
          let localStoreData = JSON.stringify({
            id: auth_data.id,
            role: auth_data.role,
            username: auth_data.username,
            token: auth_data.token,
          });
          console.log('>>>>>', this.config, localStoreData, data)
          this.setCookie(this.config.cookie, localStoreData, 5);
          resolve(0);
        })
      })


      // ask for token

      //  setCookie = (cookieName, cookieValue, expirationDays)




      // cookie.set(config.cookie, localStoreData);



      console.log('no token')
      // need to login
      this.needAuth = true;
      //this.$router.push("/auth/login");
    }


  }
}
</script>


<style>
/*
header {
  line-height: 1.5;
  max-height: 100vh;
}

.logo {
  display: block;
  margin: 0 auto 2rem;
}

nav {
  width: 100%;
  font-size: 12px;
  text-align: center;
  margin-top: 2rem;
}

nav a.router-link-exact-active {
  color: var(--color-text);
}

nav a.router-link-exact-active:hover {
  background-color: transparent;
}

nav a {
  display: inline-block;
  padding: 0 1rem;
  border-left: 1px solid var(--color-border);
}

nav a:first-of-type {
  border: 0;
}

@media (min-width: 1024px) {
  header {
    display: flex;
    place-items: center;
    padding-right: calc(var(--section-gap) / 2);
  }

  .logo {
    margin: 0 2rem 0 0;
  }

  header .wrapper {
    display: flex;
    place-items: flex-start;
    flex-wrap: wrap;
  }

  nav {
    text-align: left;
    margin-left: -1rem;
    font-size: 1rem;

    padding: 1rem 0;
    margin-top: 1rem;
  }

}
  */


/* animation
*/
@keyframes path-drift {
  0% {
    transform: translate(0px, 0px) scale(1) rotate(0deg);
    opacity: 0.55;
  }

  25% {
    transform: translate(-20px, 14px) scale(1.06) rotate(1deg);
    opacity: 0.8;
  }

  50% {
    transform: translate(-8px, 26px) scale(1.1) rotate(-1deg);
    opacity: 0.7;
  }

  75% {
    transform: translate(18px, 8px) scale(1.05) rotate(0.5deg);
    opacity: 0.85;
  }

  100% {
    transform: translate(0px, 0px) scale(1) rotate(0deg);
    opacity: 0.55;
  }
}

@keyframes glow-pulse {

  0%,
  100% {
    filter: blur(22px) brightness(1);
  }

  50% {
    filter: blur(30px) brightness(1.15);
  }
}

.animated-gradient-path::after {
  content: '';
  position: absolute;
  top: 40px;
  right: 70px;
  width: 920px;
  height: 90px;
  background: radial-gradient(circle at 40% 50%,
      rgba(182, 70, 94, 0.35) 0%,
      rgba(114, 74, 54, 0.25) 40%,
      transparent 85%);
  border-radius: 8%;
  pointer-events: none;
  z-index: 0;
  will-change: transform, opacity, filter;
  animation:
    path-drift 10s cubic-bezier(0.4, 0.0, 0.2, 1) infinite,
    glow-pulse 8s ease-in-out infinite;
}

/* Ensure content stays above animation */
.relative-content {
  position: relative;
  z-index: 1;
}


/**

     rgba(126, 166, 145, 0.35) 0%,
      rgba(78, 101, 89, 0.25) 40%,
      
      */


/** futuristic */
</style>
