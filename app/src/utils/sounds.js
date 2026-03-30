// Sound utility for toast notifications
class SoundManager {
  constructor() {
    this.audioContext = null
    this.enabled = true
    this.volume = 0.3
  }

  // Initialize audio context (required for modern browsers)
  async initAudio() {
    if (!this.audioContext) {
      try {
        this.audioContext = new (window.AudioContext || window.webkitAudioContext)()
        
        // Resume context if it's suspended (browser autoplay policy)
        if (this.audioContext.state === 'suspended') {
          await this.audioContext.resume()
        }
      } catch (error) {
        console.warn('Audio context not supported:', error)
        this.enabled = false
      }
    }
  }

  // Generate a success sound (happy beep)
  playDepositSuccess() {
    if (!this.enabled) return
    
    this.initAudio().then(() => {
      const oscillator = this.audioContext.createOscillator()
      const gainNode = this.audioContext.createGain()
      
      oscillator.connect(gainNode)
      gainNode.connect(this.audioContext.destination)
      
      // Success sound: ascending notes
      oscillator.frequency.setValueAtTime(523.25, this.audioContext.currentTime) // C5
      oscillator.frequency.setValueAtTime(659.25, this.audioContext.currentTime + 0.1) // E5
      oscillator.frequency.setValueAtTime(783.99, this.audioContext.currentTime + 0.2) // G5
      
      oscillator.type = 'sine'
      
      gainNode.gain.setValueAtTime(0, this.audioContext.currentTime)
      gainNode.gain.linearRampToValueAtTime(this.volume, this.audioContext.currentTime + 0.01)
      gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.4)
      
      oscillator.start(this.audioContext.currentTime)
      oscillator.stop(this.audioContext.currentTime + 0.4)
    })
  }

  // Generate a withdrawal success sound (different tone)
  playWithdrawalSuccess() {
    if (!this.enabled) return
    
    this.initAudio().then(() => {
      const oscillator = this.audioContext.createOscillator()
      const gainNode = this.audioContext.createGain()
      
      oscillator.connect(gainNode)
      gainNode.connect(this.audioContext.destination)
      
      // Withdrawal sound: descending notes (money going out)
      oscillator.frequency.setValueAtTime(783.99, this.audioContext.currentTime) // G5
      oscillator.frequency.setValueAtTime(659.25, this.audioContext.currentTime + 0.1) // E5
      oscillator.frequency.setValueAtTime(523.25, this.audioContext.currentTime + 0.2) // C5
      
      oscillator.type = 'triangle'
      
      gainNode.gain.setValueAtTime(0, this.audioContext.currentTime)
      gainNode.gain.linearRampToValueAtTime(this.volume * 0.8, this.audioContext.currentTime + 0.01)
      gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.35)
      
      oscillator.start(this.audioContext.currentTime)
      oscillator.stop(this.audioContext.currentTime + 0.35)
    })
  }

  // Generate an error sound (sad beep)
  playError() {
    if (!this.enabled) return
    
    this.initAudio().then(() => {
      const oscillator = this.audioContext.createOscillator()
      const gainNode = this.audioContext.createGain()
      
      oscillator.connect(gainNode)
      gainNode.connect(this.audioContext.destination)
      
      // Error sound: low, descending tone
      oscillator.frequency.setValueAtTime(220, this.audioContext.currentTime) // A3
      oscillator.frequency.linearRampToValueAtTime(180, this.audioContext.currentTime + 0.3) // Descend
      
      oscillator.type = 'sawtooth'
      
      gainNode.gain.setValueAtTime(0, this.audioContext.currentTime)
      gainNode.gain.linearRampToValueAtTime(this.volume * 0.6, this.audioContext.currentTime + 0.01)
      gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.4)
      
      oscillator.start(this.audioContext.currentTime)
      oscillator.stop(this.audioContext.currentTime + 0.4)
    })
  }

  // Coin drop sound for loading/processing
  playProcessing() {
    if (!this.enabled) return
    
    this.initAudio().then(() => {
      const oscillator = this.audioContext.createOscillator()
      const gainNode = this.audioContext.createGain()
      
      oscillator.connect(gainNode)
      gainNode.connect(this.audioContext.destination)
      
      // Processing sound: quick blip
      oscillator.frequency.setValueAtTime(800, this.audioContext.currentTime)
      oscillator.type = 'square'
      
      gainNode.gain.setValueAtTime(0, this.audioContext.currentTime)
      gainNode.gain.linearRampToValueAtTime(this.volume * 0.4, this.audioContext.currentTime + 0.01)
      gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.1)
      
      oscillator.start(this.audioContext.currentTime)
      oscillator.stop(this.audioContext.currentTime + 0.1)
    })
  }

  // Control methods
  setVolume(volume) {
    this.volume = Math.max(0, Math.min(1, volume))
  }

  setEnabled(enabled) {
    this.enabled = enabled
  }

  isEnabled() {
    return this.enabled
  }
}

// Create singleton instance
export const soundManager = new SoundManager()

// Convenience functions
export const playDepositSuccess = () => soundManager.playDepositSuccess()
export const playWithdrawalSuccess = () => soundManager.playWithdrawalSuccess()
export const playError = () => soundManager.playError()
export const playProcessing = () => soundManager.playProcessing()

export default soundManager