import { toast } from 'vue-sonner'
import { h, ref } from 'vue'
import DepositToaster from '@/components/DepositToaster.vue'
import WithdrawalToaster from '@/components/WithdrawalToaster.vue'
import { playDepositSuccess, playWithdrawalSuccess, playError, playProcessing } from '@/utils/sounds'

export function useCustomToasts() {
  // Store active loading toast IDs
  const activeDepositToast = ref(null)
  const activeWithdrawalToast = ref(null)
  
  const showDepositToast = {
    loading: (options = {}) => {
      const { amount, token = 'SOL', description = 'Processing deposit...' } = options
      
      // Dismiss any existing deposit toast
      if (activeDepositToast.value) {
        toast.dismiss(activeDepositToast.value)
      }
      
      const toastId = toast(h(DepositToaster, {
        type: 'loading',
        title: 'Deposit in Progress',
        description,
        amount,
        token
      }), {
        duration: Infinity,
        ...options.toastOptions
      })
      
      activeDepositToast.value = toastId
      return toastId
    },
    
    success: (options = {}) => {
      const { 
        amount, 
        token = 'SOL', 
        txHash, 
        description = 'Your deposit has been confirmed',
        title = 'Deposit Successful',
        playSound = true
      } = options
      
      // Play success sound! 🎉
      if (playSound) {
        playDepositSuccess()
      }
      
      // Dismiss loading toast if it exists
      if (activeDepositToast.value) {
        toast.dismiss(activeDepositToast.value)
        activeDepositToast.value = null
      }
      
      return toast(h(DepositToaster, {
        type: 'success',
        title,
        description,
        amount,
        token,
        txHash
      }), {
        duration: 6000,
        ...options.toastOptions
      })
    },
    
    error: (options = {}) => {
      const { 
        amount, 
        token = 'SOL', 
        description = 'Your deposit could not be processed',
        title = 'Deposit Failed',
        playSound = true
      } = options
      
      // Play error sound
      if (playSound) {
        playError()
      }
      
      // Dismiss loading toast if it exists
      if (activeDepositToast.value) {
        toast.dismiss(activeDepositToast.value)
        activeDepositToast.value = null
      }
      
      return toast(h(DepositToaster, {
        type: 'error',
        title,
        description,
        amount,
        token
      }), {
        duration: 8000,
        ...options.toastOptions
      })
    }
  }

  const showWithdrawalToast = {
    loading: (options = {}) => {
      const { 
        amount, 
        token = 'SOL', 
        address, 
        description = 'Processing withdrawal...'
      } = options
      
      // Dismiss any existing withdrawal toast
      if (activeWithdrawalToast.value) {
        toast.dismiss(activeWithdrawalToast.value)
      }
      
      const toastId = toast(h(WithdrawalToaster, {
        type: 'loading',
        title: 'Withdrawal in Progress',
        description,
        amount,
        token,
        address
      }), {
        duration: Infinity,
        ...options.toastOptions
      })
      
      activeWithdrawalToast.value = toastId
      return toastId
    },
    
    success: (options = {}) => {
      const { 
        amount, 
        token = 'SOL', 
        address, 
        txHash, 
        description = 'Your withdrawal has been confirmed',
        title = 'Withdrawal Successful',
        playSound = true
      } = options
      
      // Play withdrawal success sound
      if (playSound) {
        playWithdrawalSuccess()
      }
      
      // Dismiss loading toast if it exists
      if (activeWithdrawalToast.value) {
        toast.dismiss(activeWithdrawalToast.value)
        activeWithdrawalToast.value = null
      }
      
      return toast(h(WithdrawalToaster, {
        type: 'success',
        title,
        description,
        amount,
        token,
        address,
        txHash
      }), {
        duration: 6000,
        ...options.toastOptions
      })
    },
    
    error: (options = {}) => {
      const { 
        amount, 
        token = 'SOL', 
        address, 
        description = 'Your withdrawal could not be processed',
        title = 'Withdrawal Failed',
        playSound = true
      } = options
      
      // Play error sound
      if (playSound) {
        playError()
      }
      
      // Dismiss loading toast if it exists
      if (activeWithdrawalToast.value) {
        toast.dismiss(activeWithdrawalToast.value)
        activeWithdrawalToast.value = null
      }
      
      return toast(h(WithdrawalToaster, {
        type: 'error',
        title,
        description,
        amount,
        token,
        address
      }), {
        duration: 8000,
        ...options.toastOptions
      })
    }
  }

  return {
    showDepositToast,
    showWithdrawalToast,
    // Utility functions to manually dismiss toasts if needed
    dismissDepositToast: () => {
      if (activeDepositToast.value) {
        toast.dismiss(activeDepositToast.value)
        activeDepositToast.value = null
      }
    },
    dismissWithdrawalToast: () => {
      if (activeWithdrawalToast.value) {
        toast.dismiss(activeWithdrawalToast.value)
        activeWithdrawalToast.value = null
      }
    },
    // Sound control utilities
    sounds: {
      playDepositSuccess,
      playWithdrawalSuccess,
      playError,
      playProcessing
    }
  }
}