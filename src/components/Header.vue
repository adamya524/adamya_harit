<!-- filepath: src/components/Header.vue -->
<template>
  <header class="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-sm">
    <div class="flex items-center justify-between section-padding py-6">
      <!-- Left side - Auto-animating name button -->
      <div class="flex items-center">
        <button 
          @click="toggleInfoCard"
          @mouseenter="handleMouseEnter"
          @mouseleave="handleMouseLeave"
          class="adamya-button text-lg font-mono font-medium hover:text-blue-400 transition-colors cursor-pointer"
        >
          <span class="text-blue-400">&lt;/&gt;</span>
          <span class="mx-2 adamya-text">adamya</span>
          <span class="text-green-400">:~$</span>
        </button>
      </div>
      
      <!-- Center - Coordinates -->
      <div class="absolute left-1/2 transform -translate-x-1/2">
        <div class="text-sm text-gray-400 font-mono">28.4595° N, 77.0266° E</div>
      </div>
      
      <!-- Right side - Time and Burger Menu -->
      <div class="flex items-center space-x-6">
        <div class="text-sm font-mono">{{ currentTime }}</div>
        
        <!-- Burger Menu Button -->
        <button 
          @click="toggleMenu" 
          @mouseenter="playHoverSound"
          class="relative w-6 h-6 flex flex-col justify-center items-center space-y-1 group"
          :class="{ 'open': isMenuOpen }"
        >
          <span class="block w-6 h-0.5 bg-white transition-all duration-300 group-hover:bg-blue-400"
                :class="{ 'rotate-45 translate-y-2': isMenuOpen }"></span>
          <span class="block w-6 h-0.5 bg-white transition-all duration-300 group-hover:bg-blue-400"
                :class="{ 'opacity-0': isMenuOpen }"></span>
          <span class="block w-6 h-0.5 bg-white transition-all duration-300 group-hover:bg-blue-400"
                :class="{ '-rotate-45 -translate-y-2': isMenuOpen }"></span>
        </button>
      </div>
    </div>
  </header>

  <!-- Holographic Info Card Popup -->
  <div 
    v-if="showInfoCard" 
    class="fixed inset-0 bg-black/70 backdrop-blur-sm z-[9998] flex items-center justify-center p-8"
    @click="closeInfoCard"
    @mouseenter="keepCardOpen"
    @mouseleave="closeInfoCard"
  >
    <HolographicSection>
      <div @click.stop @mouseenter="keepCardOpen" class="max-w-md">
        <!-- Close button -->
        <div class="flex justify-end mb-4">
          <button 
            @click="closeInfoCard"
            @mouseenter="playHoverSound"
            class="text-cyan-400 hover:text-white text-xl"
          >
            ✕
          </button>
        </div>
        
        <!-- Content -->
        <div class="text-center">
          <!-- Avatar -->
          <div class="mx-auto mb-6 w-20 h-20 rounded-full bg-gradient-to-r from-cyan-400/20 to-blue-400/20 p-0.5">
            <div class="w-full h-full bg-black rounded-full flex items-center justify-center text-3xl">
              👨‍💻
            </div>
          </div>
          
          <!-- Name -->
          <h2 class="text-2xl font-bold text-white mb-4">Adamya Harit</h2>
          
          <!-- Terminal output -->
          <div class="bg-black/60 rounded p-3 mb-6 border border-cyan-400/30 text-left">
            <div class="text-green-400 font-mono text-xs mb-1">$ echo "${random_fact}"</div>
            <div class="text-gray-300 font-mono text-sm min-h-[40px] flex items-center">
              <span>{{ currentOneLiner }}</span>
              <span class="ml-1 animate-pulse text-green-400">_</span>
            </div>
          </div>
          
          <!-- Button -->
          <button 
            @click="changeOneLiner"
            @mouseenter="playHoverSound"
            class="px-4 py-2 bg-transparent border border-cyan-400/50 text-cyan-400 rounded hover:bg-cyan-400/10 transition-all duration-300 font-mono text-xs"
          >
            {{ buttonText }}
          </button>
        </div>
      </div>
    </HolographicSection>
  </div>

  <!-- Full Page Menu -->
  <div 
    v-if="isMenuOpen" 
    class="fixed inset-0 bg-black z-[9999] overflow-hidden"
  >
    <!-- Close button -->
    <button 
      @click="closeMenu"
      @mouseenter="playHoverSound"
      class="fixed top-6 right-6 text-white text-2xl hover:text-blue-400 transition-colors z-[10000]"
    >
      ✕
    </button>
    
    <!-- Menu Content -->
    <div class="flex flex-col justify-center min-h-screen px-8 md:px-16">
      <div class="space-y-0">
        <div class="menu-item border-b border-gray-800 py-8" @mouseenter="playHoverSound">
          <a href="#home" @click="closeMenu" class="block">
            <div class="flex items-center space-x-8">
              <span class="text-gray-500 text-xl font-mono">01</span>
              <h2 class="text-6xl md:text-8xl font-bold text-white transition-colors duration-300 hover:text-blue-400">Home</h2>
            </div>
          </a>
        </div>
        
        <div class="menu-item border-b border-gray-800 py-8" @mouseenter="playHoverSound">
          <a href="#work" @click="closeMenu" class="block">
            <div class="flex items-center space-x-8">
              <span class="text-gray-500 text-xl font-mono">02</span>
              <h2 class="text-6xl md:text-8xl font-bold text-white transition-colors duration-300 hover:text-blue-400">Work</h2>
            </div>
          </a>
        </div>
        
        <div class="menu-item border-b border-gray-800 py-8" @mouseenter="playHoverSound">
          <a href="#about" @click="closeMenu" class="block">
            <div class="flex items-center space-x-8">
              <span class="text-gray-500 text-xl font-mono">03</span>
              <h2 class="text-6xl md:text-8xl font-bold text-white transition-colors duration-300 hover:text-blue-400">About</h2>
            </div>
          </a>
        </div>
        
        <div class="menu-item border-b border-gray-800 py-8" @mouseenter="playHoverSound">
          <a href="#journal" @click="closeMenu" class="block">
            <div class="flex items-center space-x-8">
              <span class="text-gray-500 text-xl font-mono">04</span>
              <h2 class="text-6xl md:text-8xl font-bold text-white transition-colors duration-300 hover:text-blue-400">Journal</h2>
            </div>
          </a>
        </div>
      </div>
      
      <div class="fixed bottom-8 left-8 text-xs text-gray-500 font-mono space-y-1">
        <div>status: <span class="text-green-400">online</span></div>
        <div>location: 28.4595° N, 77.0266° E</div>
        <div>local time: {{ currentTime }}</div>
      </div>
    </div>
  </div>
</template>

<script>
import HolographicSection from './HolographicSection.vue'

export default {
  name: 'Header',
  components: {
    HolographicSection
  },
  data() {
    return {
      currentTime: '',
      timeInterval: null,
      isMenuOpen: false,
      showInfoCard: false,
      currentIndex: 0,
      audioContext: null,
      soundEnabled: true,
      hoverTimeout: null,
      oneLiners: [
        "Accepting job offers and emotional support in equal measures 🤝",
        "May the Force be with you... and also with your codebase ⚡",
        "F1 fan who codes faster than Hamilton's pit stops 🏎️",
        "Basketball enthusiast who shoots code like Curry shoots threes 🏀",
        "I find your lack of unit tests... disturbing 🎭",
        "Writing clean code since Order 66 was executed 💀",
        "Frontend Jedi, Backend Sith, Full-stack Chosen One ⚔️",
        "My code compiles faster than a podracer on Boonta Eve 🚀",
        "Debugging like I'm defusing a Death Star reactor core 💣",
        "Coffee-driven developer with a PhD in Stack Overflow 📚",
        "These aren't the bugs you're looking for *waves hand* 👋",
        "Building responsive UIs in a galaxy far, far away... 🌌"
      ],
      buttonTexts: [
        "next_fact()",
        "get_wisdom()",
        "fetch_truth()",
        "compile_humor()",
        "execute_honesty()",
        "render_personality()"
      ]
    }
  },
  computed: {
    currentOneLiner() {
      return this.oneLiners[this.currentIndex]
    },
    buttonText() {
      return this.buttonTexts[this.currentIndex % this.buttonTexts.length]
    }
  },
  mounted() {
    this.updateTime()
    this.timeInterval = setInterval(this.updateTime, 1000)
    this.initAudio()
  },
  beforeUnmount() {
    if (this.timeInterval) {
      clearInterval(this.timeInterval)
    }
    if (this.hoverTimeout) {
      clearTimeout(this.hoverTimeout)
    }
  },
  methods: {
    updateTime() {
      const now = new Date()
      this.currentTime = now.toLocaleTimeString('en-US', { 
        hour12: true,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      })
    },
    initAudio() {
      try {
        this.audioContext = new (window.AudioContext || window.webkitAudioContext)()
      } catch (e) {
        this.soundEnabled = false
      }
    },
    handleMouseEnter() {
      if (this.hoverTimeout) {
        clearTimeout(this.hoverTimeout)
        this.hoverTimeout = null
      }
      this.showInfoCard = true
      this.playHoverSound()
    },
    toggleInfoCard() {
      this.showInfoCard = !this.showInfoCard
      this.playClickSound()
    },
    handleMouseLeave() {
      this.hoverTimeout = setTimeout(() => {
        this.showInfoCard = false
      }, 300)
    },
    keepCardOpen() {
      if (this.hoverTimeout) {
        clearTimeout(this.hoverTimeout)
        this.hoverTimeout = null
      }
    },
    closeInfoCard() {
      this.showInfoCard = false
      this.playClickSound()
    },
    changeOneLiner() {
      this.currentIndex = (this.currentIndex + 1) % this.oneLiners.length
      this.playClickSound()
    },
    createSwooshSound(duration = 150, reverse = false) {
      if (!this.soundEnabled || !this.audioContext) return
      
      try {
        const bufferSize = this.audioContext.sampleRate * (duration / 1000)
        const buffer = this.audioContext.createBuffer(1, bufferSize, this.audioContext.sampleRate)
        const output = buffer.getChannelData(0)
        
        for (let i = 0; i < bufferSize; i++) {
          output[i] = Math.random() * 2 - 1
        }
        
        const whiteNoise = this.audioContext.createBufferSource()
        whiteNoise.buffer = buffer
        
        const filter = this.audioContext.createBiquadFilter()
        filter.type = 'highpass'
        filter.frequency.setValueAtTime(reverse ? 8000 : 2000, this.audioContext.currentTime)
        filter.frequency.exponentialRampToValueAtTime(reverse ? 2000 : 8000, this.audioContext.currentTime + duration / 1000)
        
        const gainNode = this.audioContext.createGain()
        gainNode.gain.setValueAtTime(0, this.audioContext.currentTime)
        gainNode.gain.linearRampToValueAtTime(0.15, this.audioContext.currentTime + 0.01)
        gainNode.gain.exponentialRampToValueAtTime(0.001, this.audioContext.currentTime + duration / 1000)
        
        whiteNoise.connect(filter)
        filter.connect(gainNode)
        gainNode.connect(this.audioContext.destination)
        
        whiteNoise.start(this.audioContext.currentTime)
        whiteNoise.stop(this.audioContext.currentTime + duration / 1000)
      } catch (e) {
        console.log('Sound play error:', e)
      }
    },
    playHoverSound() {
      this.createSwooshSound(80, false)
    },
    playMenuOpenSound() {
      this.createSwooshSound(200, false)
    },
    playMenuCloseSound() {
      this.createSwooshSound(180, true)
    },
    playClickSound() {
      this.createSwooshSound(120, true)
    },
    toggleMenu() {
      this.isMenuOpen = !this.isMenuOpen
      
      if (this.isMenuOpen) {
        this.playMenuOpenSound()
        document.body.style.overflow = 'hidden'
      } else {
        this.playMenuCloseSound()
        document.body.style.overflow = 'auto'
      }
    },
    closeMenu() {
      this.isMenuOpen = false
      this.playMenuCloseSound()
      document.body.style.overflow = 'auto'
    }
  }
}
</script>

<!-- filepath: src/components/Header.vue -->
<style scoped>
/* Auto-cycling animations for adamya text */
.adamya-text {
  display: inline-block;
  animation: auto-cycle 9s ease-in-out infinite;
}

@keyframes auto-cycle {
  /* Jump animation (0-3s) */
  0%, 25% { 
    transform: scale(1) translateY(0); 
  }
  2% { 
    transform: scale(1.2) translateY(-5px); 
  }
  4% { 
    transform: scale(1.1) translateY(-2px); 
  }
  6% { 
    transform: scale(1) translateY(0); 
  }
  
  /* Fall animation (3-6s) */
  33% { 
    transform: scale(1) translateY(-8px); 
  }
  35% { 
    transform: scale(0.9) translateY(4px); 
  }
  37% { 
    transform: scale(1.1) translateY(-1px); 
  }
  40% { 
    transform: scale(1) translateY(0); 
  }
  
  /* Stomp animation (6-9s) */
  66% { 
    transform: scale(1) translateY(0); 
  }
  68% { 
    transform: scale(1.3) translateY(-3px); 
  }
  70% { 
    transform: scale(0.8) translateY(2px); 
  }
  72% { 
    transform: scale(1.2) translateY(-1px); 
  }
  74% { 
    transform: scale(0.9) translateY(1px); 
  }
  76% { 
    transform: scale(1) translateY(0); 
  }
  
  80%, 100% { 
    transform: scale(1) translateY(0); 
  }
}

/* Enhanced hover effect */
.adamya-button:hover .adamya-text {
  animation: mega-bounce 0.6s ease;
}

@keyframes mega-bounce {
  0% { 
    transform: scale(1) translateY(0); 
  }
  20% { 
    transform: scale(1.4) translateY(-6px); 
  }
  40% { 
    transform: scale(0.9) translateY(3px); 
  }
  60% { 
    transform: scale(1.2) translateY(-2px); 
  }
  80% { 
    transform: scale(0.95) translateY(1px); 
  }
  100% { 
    transform: scale(1) translateY(0); 
  }
}

/* Smooth burger menu animation */
.open span:nth-child(1) {
  transform: rotate(45deg) translateY(8px);
}

.open span:nth-child(2) {
  opacity: 0;
}

.open span:nth-child(3) {
  transform: rotate(-45deg) translateY(-8px);
}

/* Menu item hover effects */
.menu-item {
  transition: all 0.3s ease;
}

.menu-item:hover {
  background: rgba(255, 255, 255, 0.02);
}

/* Responsive text sizes */
@media (max-width: 768px) {
  .menu-item h2 {
    font-size: 3rem !important;
  }
}
</style>