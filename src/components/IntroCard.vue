<!-- filepath: src/components/IntroCard.vue -->
<template>
  <section class="relative min-h-screen flex flex-col justify-center px-8 py-20 overflow-hidden">
    <!-- Scrolling text at the top -->
    <div class="absolute top-1/4 left-0 right-0 pointer-events-none z-0">
      <div class="scrolling-text">
        developer • engineer • creator • innovator • developer • engineer • creator • innovator • developer • engineer • creator • innovator •
      </div>
    </div>
    
    <!-- Intro card below scrolling text -->
    <div class="relative z-10 mt-32 flex justify-center">
      <div class="w-full max-w-3xl holographic-panel p-6 md:p-8">
        <!-- Content -->
        <div class="flex flex-col md:flex-row items-center space-y-6 md:space-y-0 md:space-x-8">
          <!-- Avatar -->
          <div class="flex-shrink-0">
            <div class="relative">
              <div class="w-24 h-24 rounded-full bg-gradient-to-r from-cyan-400/20 to-blue-400/20 p-0.5 holographic-border">
                <div class="w-full h-full bg-black rounded-full flex items-center justify-center text-3xl">
                  👨‍💻
                </div>
              </div>
              <!-- Status dot -->
              <div class="absolute -bottom-1 -right-1 bg-green-400 w-4 h-4 rounded-full border-2 border-black animate-pulse">
                <div class="w-1 h-1 bg-black rounded-full mx-auto mt-1"></div>
              </div>
            </div>
          </div>
          
          <!-- Text content -->
          <div class="flex-1 text-center md:text-left">
            <div class="mb-1">
              <span class="text-cyan-400 font-mono text-xs">~/adamya$</span>
            </div>
            <h1 class="text-2xl md:text-3xl font-bold mb-4 text-white holographic-text">
              Adamya Harit
            </h1>
            
            <!-- Terminal output -->
            <div class="bg-black/60 rounded p-3 mb-4 border border-cyan-400/30 holographic-terminal">
              <div class="text-green-400 font-mono text-xs mb-1">$ echo "${random_fact}"</div>
              <div class="text-gray-300 font-mono text-sm md:text-base min-h-[40px] flex items-center">
                <span>{{ currentOneLiner }}</span>
                <span class="ml-1 animate-pulse text-green-400">_</span>
              </div>
            </div>
            
            <!-- Holographic button -->
            <button 
              @click="changeOneLiner"
              @mouseenter="playHoverSound"
              class="holographic-button px-4 py-2 font-mono text-xs"
            >
              {{ buttonText }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'IntroCard',
  data() {
    return {
      currentIndex: 0,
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
  methods: {
    changeOneLiner() {
      this.currentIndex = (this.currentIndex + 1) % this.oneLiners.length
      this.playClickSound()
    },
    playHoverSound() {
      this.createSwooshSound(60)
    },
    playClickSound() {
      this.createSwooshSound(120, true)
    },
    createSwooshSound(duration = 100, reverse = false) {
      try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)()
        const bufferSize = audioContext.sampleRate * (duration / 1000)
        const buffer = audioContext.createBuffer(1, bufferSize, audioContext.sampleRate)
        const output = buffer.getChannelData(0)
        
        for (let i = 0; i < bufferSize; i++) {
          output[i] = Math.random() * 2 - 1
        }
        
        const whiteNoise = audioContext.createBufferSource()
        whiteNoise.buffer = buffer
        
        const filter = audioContext.createBiquadFilter()
        filter.type = 'highpass'
        filter.frequency.setValueAtTime(reverse ? 6000 : 3000, audioContext.currentTime)
        filter.frequency.exponentialRampToValueAtTime(reverse ? 3000 : 6000, audioContext.currentTime + duration / 1000)
        
        const gainNode = audioContext.createGain()
        gainNode.gain.setValueAtTime(0, audioContext.currentTime)
        gainNode.gain.linearRampToValueAtTime(0.08, audioContext.currentTime + 0.01)
        gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + duration / 1000)
        
        whiteNoise.connect(filter)
        filter.connect(gainNode)
        gainNode.connect(audioContext.destination)
        
        whiteNoise.start(audioContext.currentTime)
        whiteNoise.stop(audioContext.currentTime + duration / 1000)
      } catch (e) {
        // Silent fail
      }
    }
  }
}
</script>

<style scoped>
/* Scrolling text background */
.scrolling-text {
  white-space: nowrap;
  font-size: 8rem;
  font-weight: bold;
  color: rgba(255, 255, 255, 0.05);
  animation: scroll-horizontal 25s linear infinite;
  pointer-events: none;
}

@keyframes scroll-horizontal {
  0% {
    transform: translateX(100%);
  }
  100% {
    transform: translateX(-100%);
  }
}

/* Holographic panel effect */
.holographic-panel {
  background: linear-gradient(135deg, 
    rgba(0, 255, 255, 0.1) 0%, 
    rgba(0, 0, 0, 0.8) 20%, 
    rgba(0, 0, 0, 0.9) 80%, 
    rgba(0, 255, 255, 0.1) 100%);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(0, 255, 255, 0.3);
  border-radius: 12px;
  box-shadow: 
    0 0 20px rgba(0, 255, 255, 0.1),
    inset 0 1px 0 rgba(255, 255, 255, 0.1);
  position: relative;
  overflow: hidden;
}

.holographic-panel::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, 
    transparent, 
    rgba(0, 255, 255, 0.1), 
    transparent);
  animation: holographic-shine 3s infinite;
}

@keyframes holographic-shine {
  0% { left: -100%; }
  100% { left: 100%; }
}

/* Holographic text effect */
.holographic-text {
  background: linear-gradient(45deg, #00ffff, #ffffff, #00ffff);
  background-size: 200% 200%;
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: holographic-text-glow 2s ease-in-out infinite alternate;
}

@keyframes holographic-text-glow {
  0% { background-position: 0% 50%; }
  100% { background-position: 100% 50%; }
}

/* Holographic terminal */
.holographic-terminal {
  background: rgba(0, 0, 0, 0.7);
  border: 1px solid rgba(0, 255, 255, 0.3);
  box-shadow: 
    0 0 10px rgba(0, 255, 255, 0.1),
    inset 0 0 10px rgba(0, 255, 255, 0.05);
}

/* Holographic button */
.holographic-button {
  background: transparent;
  border: 1px solid rgba(0, 255, 255, 0.5);
  color: rgba(0, 255, 255, 0.8);
  border-radius: 6px;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.holographic-button:hover {
  background: rgba(0, 255, 255, 0.1);
  color: #00ffff;
  box-shadow: 0 0 15px rgba(0, 255, 255, 0.3);
  transform: translateY(-1px);
}

.holographic-button::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, 
    transparent, 
    rgba(0, 255, 255, 0.2), 
    transparent);
  transition: left 0.5s;
}

.holographic-button:hover::before {
  left: 100%;
}

/* Holographic border for avatar */
.holographic-border {
  animation: holographic-rotate 4s linear infinite;
}

@keyframes holographic-rotate {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

/* Responsive */
@media (max-width: 768px) {
  .scrolling-text {
    font-size: 4rem;
  }
}

@media (max-width: 480px) {
  .scrolling-text {
    font-size: 2.5rem;
  }
}
</style>