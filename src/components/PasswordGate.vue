<!-- filepath: src/components/PasswordGate.vue -->
<template>
  <div v-if="!isAuthenticated" class="password-gate">
    <!-- Starry background for password screen -->
    <canvas ref="passwordStarsCanvas" class="password-stars-canvas"></canvas>
    
    <!-- Simple opening text and password -->
    <div class="simple-content">
      <div class="opening-text">
        <p class="intro-line" :class="{ 'fade-in': showLine1 }">
          Within a short time, in a store very, very near you...
        </p>
        <p class="intro-line" :class="{ 'fade-in': showLine2 }">
          A digital portfolio awaits discovery.
        </p>
        <p class="intro-line" :class="{ 'fade-in': showLine3 }">
          Enter the secret code to continue.
        </p>
      </div>
      
      <!-- Simple password input -->
      <div v-if="showPasswordInput" class="password-section">
        <input 
          ref="passwordInput"
          v-model="password"
          @keyup.enter="checkPassword"
          @input="clearError"
          type="password"
          placeholder="Password..."
          class="simple-password-input"
          :class="{ 'error': hasError }"
          autocomplete="off"
        >
        
        <div v-if="hasError" class="simple-error">
          Incorrect password. Try again.
        </div>
        
        <div class="simple-hint">
          Hint: May the [number]th be with you (as one word)
        </div>
      </div>
    </div>
  </div>
  
  <!-- Simple Wormhole Effect (no text) -->
  <div v-else-if="showHyperspace" class="hyperspace-container">
    <canvas ref="hyperspaceCanvas" class="hyperspace-canvas"></canvas>
    <!-- Wormhole flash effect -->
    <div v-if="showFlash" class="wormhole-flash"></div>
  </div>
</template>

<script>
export default {
  name: 'PasswordGate',
  props: {
    secretPassword: {
      type: String,
      default: 'maythe24thbewithyou'
    }
  },
  data() {
    return {
      password: '',
      hasError: false,
      isAuthenticated: false,
      showHyperspace: false,
      showFlash: false,
      showLine1: false,
      showLine2: false,
      showLine3: false,
      showPasswordInput: false,
      hyperspacePhase: 'tunnel',
      hyperspaceCanvas: null,
      hyperspaceCtx: null,
      passwordStarsCanvas: null,
      passwordStarsCtx: null,
      passwordStars: [],
      stars: [],
      wormholeRadius: 0,
      tunnelSpeed: 5,
      animationId: null,
      passwordAnimationId: null,
      time: 0
    }
  },
  mounted() {
    this.initPasswordStars()
    this.showOpeningSequence()
  },
  methods: {
    initPasswordStars() {
      this.passwordStarsCanvas = this.$refs.passwordStarsCanvas
      if (!this.passwordStarsCanvas) return
      
      this.passwordStarsCtx = this.passwordStarsCanvas.getContext('2d')
      this.passwordStarsCanvas.width = window.innerWidth
      this.passwordStarsCanvas.height = window.innerHeight
      
      // Create simple starfield
      this.passwordStars = []
      for (let i = 0; i < 200; i++) {
        this.passwordStars.push({
          x: Math.random() * this.passwordStarsCanvas.width,
          y: Math.random() * this.passwordStarsCanvas.height,
          size: Math.random() * 2 + 0.5,
          opacity: Math.random() * 0.8 + 0.2,
          twinkleSpeed: Math.random() * 0.02 + 0.01
        })
      }
      
      this.animatePasswordStars()
    },
    animatePasswordStars() {
      if (!this.passwordStarsCtx || this.showHyperspace) return
      
      this.passwordStarsCtx.fillStyle = 'rgba(0, 0, 0, 1)'
      this.passwordStarsCtx.fillRect(0, 0, this.passwordStarsCanvas.width, this.passwordStarsCanvas.height)
      
      this.passwordStars.forEach(star => {
        // Twinkling effect
        star.opacity += (Math.random() - 0.5) * star.twinkleSpeed
        star.opacity = Math.max(0.1, Math.min(1, star.opacity))
        
        this.passwordStarsCtx.beginPath()
        this.passwordStarsCtx.arc(star.x, star.y, star.size, 0, Math.PI * 2)
        this.passwordStarsCtx.fillStyle = `rgba(255, 255, 255, ${star.opacity})`
        this.passwordStarsCtx.fill()
      })
      
      this.passwordAnimationId = requestAnimationFrame(this.animatePasswordStars)
    },
    showOpeningSequence() {
      // Show first line after 1 second
      setTimeout(() => {
        this.showLine1 = true
      }, 1000)
      
      // Show second line after 3 seconds
      setTimeout(() => {
        this.showLine2 = true
      }, 3000)
      
      // Show third line after 5 seconds
      setTimeout(() => {
        this.showLine3 = true
      }, 5000)
      
      // Show password input after 7 seconds
      setTimeout(() => {
        this.showPasswordInput = true
        this.$nextTick(() => {
          this.$refs.passwordInput?.focus()
        })
      }, 7000)
    },
    checkPassword() {
      if (this.password.toLowerCase().trim() === this.secretPassword.toLowerCase()) {
        this.hasError = false
        this.isAuthenticated = true
        this.startHyperspace()
      } else {
        this.hasError = true
        this.password = ''
        setTimeout(() => {
          this.$refs.passwordInput?.focus()
        }, 100)
      }
    },
    clearError() {
      this.hasError = false
    },
    startHyperspace() {
      // Stop password stars animation
      if (this.passwordAnimationId) {
        cancelAnimationFrame(this.passwordAnimationId)
      }
      
      this.showHyperspace = true
      this.$nextTick(() => {
        this.initHyperspace()
        
        // Phase 1: Tunnel effect (2 seconds)
        setTimeout(() => {
          this.hyperspacePhase = 'jump'
          this.tunnelSpeed = 25
        }, 2000)
        
        // Phase 2: Flash and jump (0.5 seconds)
        setTimeout(() => {
          this.showFlash = true
          this.hyperspacePhase = 'ending'
        }, 2500)
        
        // Phase 3: Complete transition
        setTimeout(() => {
          this.completeEntry()
        }, 3200)
      })
    },
    initHyperspace() {
      this.hyperspaceCanvas = this.$refs.hyperspaceCanvas
      if (!this.hyperspaceCanvas) return
      
      this.hyperspaceCtx = this.hyperspaceCanvas.getContext('2d')
      this.hyperspaceCanvas.width = window.innerWidth
      this.hyperspaceCanvas.height = window.innerHeight
      
      // Create stars for hyperspace effect
      this.stars = []
      for (let i = 0; i < 800; i++) {
        this.stars.push({
          x: (Math.random() - 0.5) * 3000,
          y: (Math.random() - 0.5) * 3000,
          z: Math.random() * 2000 + 1,
          prevZ: 0,
          color: this.getStarColor()
        })
      }
      
      this.wormholeRadius = 0
      this.time = 0
      this.animateHyperspace()
    },
    getStarColor() {
      const colors = [
        'rgba(255, 255, 255,',
        'rgba(100, 200, 255,',
        'rgba(255, 200, 100,',
        'rgba(200, 255, 200,',
        'rgba(255, 150, 255,',
      ]
      return colors[Math.floor(Math.random() * colors.length)]
    },
    animateHyperspace() {
      if (!this.hyperspaceCtx || !this.showHyperspace) return
      
      this.time += 0.05
      
      // Dynamic background based on phase
      if (this.hyperspacePhase === 'tunnel') {
        this.hyperspaceCtx.fillStyle = 'rgba(0, 0, 0, 0.15)'
      } else if (this.hyperspacePhase === 'jump') {
        this.hyperspaceCtx.fillStyle = 'rgba(0, 0, 50, 0.3)'
      } else {
        this.hyperspaceCtx.fillStyle = 'rgba(255, 255, 255, 0.1)'
      }
      
      this.hyperspaceCtx.fillRect(0, 0, this.hyperspaceCanvas.width, this.hyperspaceCanvas.height)
      
      const centerX = this.hyperspaceCanvas.width / 2
      const centerY = this.hyperspaceCanvas.height / 2
      
      // Draw wormhole tunnel rings
      if (this.hyperspacePhase === 'tunnel' || this.hyperspacePhase === 'jump') {
        this.drawWormholeTunnel(centerX, centerY)
      }
      
      // Draw and animate stars
      this.stars.forEach(star => {
        star.prevZ = star.z
        star.z -= this.tunnelSpeed
        
        if (star.z <= 0) {
          star.x = (Math.random() - 0.5) * 3000
          star.y = (Math.random() - 0.5) * 3000
          star.z = 2000
          star.prevZ = star.z
        }
        
        const x = centerX + (star.x / star.z) * centerX * 0.8
        const y = centerY + (star.y / star.z) * centerY * 0.8
        const prevX = centerX + (star.x / star.prevZ) * centerX * 0.8
        const prevY = centerY + (star.y / star.prevZ) * centerY * 0.8
        
        if (x > -50 && x < this.hyperspaceCanvas.width + 50 && 
            y > -50 && y < this.hyperspaceCanvas.height + 50) {
          
          this.hyperspaceCtx.beginPath()
          this.hyperspaceCtx.moveTo(prevX, prevY)
          this.hyperspaceCtx.lineTo(x, y)
          
          const opacity = Math.min(1 / star.z * 1000, 1)
          const lineWidth = Math.max(5 / star.z * 100, 0.5)
          
          if (this.hyperspacePhase === 'jump') {
            this.hyperspaceCtx.strokeStyle = star.color + (opacity * 1.5) + ')'
            this.hyperspaceCtx.lineWidth = lineWidth * 2
          } else {
            this.hyperspaceCtx.strokeStyle = star.color + opacity + ')'
            this.hyperspaceCtx.lineWidth = lineWidth
          }
          
          this.hyperspaceCtx.stroke()
          
          this.hyperspaceCtx.beginPath()
          this.hyperspaceCtx.arc(x, y, Math.max(3 / star.z * 150, 0.5), 0, Math.PI * 2)
          this.hyperspaceCtx.fillStyle = 'rgba(255, 255, 255,' + opacity + ')'
          this.hyperspaceCtx.fill()
        }
      })
      
      if (this.showHyperspace) {
        this.animationId = requestAnimationFrame(this.animateHyperspace)
      }
    },
    drawWormholeTunnel(centerX, centerY) {
      for (let i = 0; i < 20; i++) {
        const ringZ = 100 + i * 100
        const radius = (this.wormholeRadius + i * 50) / ringZ * 50000
        
        if (radius > 10 && radius < Math.max(centerX, centerY)) {
          this.hyperspaceCtx.beginPath()
          this.hyperspaceCtx.arc(centerX, centerY, radius, 0, Math.PI * 2)
          
          const opacity = Math.max(0.1, 1 - i / 20)
          if (this.hyperspacePhase === 'jump') {
            this.hyperspaceCtx.strokeStyle = `rgba(100, 200, 255, ${opacity * 0.8})`
            this.hyperspaceCtx.lineWidth = 3
          } else {
            this.hyperspaceCtx.strokeStyle = `rgba(0, 150, 255, ${opacity * 0.4})`
            this.hyperspaceCtx.lineWidth = 1
          }
          
          this.hyperspaceCtx.stroke()
        }
      }
      
      this.wormholeRadius += this.tunnelSpeed * 2
    },
    completeEntry() {
      this.showHyperspace = false
      this.showFlash = false
      if (this.animationId) {
        cancelAnimationFrame(this.animationId)
      }
      this.$emit('authenticated')
    }
  },
  beforeUnmount() {
    if (this.animationId) {
      cancelAnimationFrame(this.animationId)
    }
    if (this.passwordAnimationId) {
      cancelAnimationFrame(this.passwordAnimationId)
    }
  }
}
</script>

<style scoped>
.password-gate {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100vh;
  background: #000;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10000;
}

.password-stars-canvas {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}

.simple-content {
  position: relative;
  z-index: 10001;
  text-align: center;
  max-width: 600px;
  padding: 2rem;
}

.opening-text {
  margin-bottom: 3rem;
}

.intro-line {
  color: white;
  font-size: 0.9rem;
  line-height: 1.4;
  margin-bottom: 1rem;
  opacity: 0;
  transform: translateY(20px);
  transition: all 1.5s ease-out;
  font-weight: normal;
}

.intro-line.fade-in {
  opacity: 1;
  transform: translateY(0);
}

.password-section {
  opacity: 0;
  transform: translateY(20px);
  animation: fadeInUp 1s ease-out 0.5s forwards;
}

.simple-password-input {
  width: 100%;
  max-width: 300px;
  padding: 12px 16px;
  background: transparent;
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 4px;
  color: white;
  font-size: 1rem;
  outline: none;
  transition: all 0.3s ease;
  text-align: center;
}

.simple-password-input:focus {
  border-color: rgba(255, 255, 255, 0.6);
}

.simple-password-input.error {
  border-color: #ff4444;
  animation: shake 0.5s ease-in-out;
}

.simple-password-input::placeholder {
  color: rgba(255, 255, 255, 0.5);
}

.simple-error {
  color: #ff6b6b;
  font-size: 0.8rem;
  margin-top: 0.5rem;
  animation: fadeIn 0.3s ease-in-out;
}

.simple-hint {
  color: rgba(255, 255, 255, 0.6);
  font-size: 0.7rem;
  margin-top: 1rem;
  line-height: 1.3;
}

.hyperspace-container {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100vh;
  background: #000;
  z-index: 10000;
}

.hyperspace-canvas {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}

.wormhole-flash {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: radial-gradient(circle at center, 
    rgba(255, 255, 255, 0.9) 0%, 
    rgba(100, 200, 255, 0.7) 30%, 
    rgba(0, 100, 200, 0.5) 60%, 
    transparent 100%);
  animation: flash 0.7s ease-out;
  z-index: 10002;
  pointer-events: none;
}

@keyframes fadeInUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes flash {
  0% { opacity: 0; transform: scale(0.1); }
  50% { opacity: 1; transform: scale(1.2); }
  100% { opacity: 0; transform: scale(2); }
}

@keyframes shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-5px); }
  75% { transform: translateX(5px); }
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}
</style>