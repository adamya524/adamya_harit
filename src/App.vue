<!-- filepath: src/App.vue -->
<template>
  <div id="app" class="relative">
    <!-- Password Gate (shows first) -->
    <PasswordGate 
      v-if="!isAuthenticated"
      @authenticated="handleAuthentication"
      secret-password="maythe24thbewithyou"
    />
    
    <!-- Main Portfolio (shows after authentication) -->
    <div v-else>
      <StarryBackground />
      <MorphingGeometry />
      <Header />
      
      <main>
        <Hero id="home" />
        <About id="about" />
        <Projects id="projects" />
        <Resume id="resume" />
        <Contact id="contact" />
      </main>
      
      <TerminalInterface />
    </div>
  </div>
</template>

<script>
import PasswordGate from './components/PasswordGate.vue'
import StarryBackground from './components/StarryBackground.vue'
import MorphingGeometry from './components/MorphingGeometry.vue'
import TerminalInterface from './components/TerminalInterface.vue'
import Header from './components/Header.vue'
import Hero from './components/Hero.vue'
import About from './components/About.vue'
import Projects from './components/Projects.vue'
import Resume from './components/Resume.vue'
import Contact from './components/Contact.vue'

export default {
  name: 'App',
  components: {
    PasswordGate,
    StarryBackground,
    MorphingGeometry,
    TerminalInterface,
    Header,
    Hero,
    About,
    Projects,
    Resume,
    Contact
  },
  data() {
    return {
      isAuthenticated: false
    }
  },
  methods: {
    handleAuthentication() {
      this.isAuthenticated = true
    }
  }
}
</script>

<style>
/* Global CSS Reset */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html, body {
  height: 100%;
  background: #000;
  color: #fff;
  font-family: Arial, sans-serif;
  overflow-x: hidden;
}

#app {
  width: 100%;
  min-height: 100vh;
  background: #000;
  position: relative;
}

/* Background components - properly aligned */
.starry-background {
  position: fixed !important;
  top: 0 !important;
  left: 0 !important;
  width: 100vw !important;
  height: 100vh !important;
  z-index: -2 !important;
  pointer-events: none !important;
  margin: 0 !important;
  padding: 0 !important;
}

.morphing-geometry {
  position: fixed !important;
  top: 0 !important;
  left: 0 !important;
  width: 100vw !important;
  height: 100vh !important;
  z-index: -1 !important;
  pointer-events: none !important;
  margin: 0 !important;
  padding: 0 !important;
}

/* Ensure StarryBackground canvas is properly positioned */
.starry-background canvas {
  position: fixed !important;
  top: 0 !important;
  left: 0 !important;
  width: 100vw !important;
  height: 100vh !important;
  display: block !important;
  z-index: -2 !important;
}

/* Header positioning */
header {
  position: relative;
  z-index: 100;
  width: 100%;
}

/* Main content */
main {
  position: relative;
  z-index: 10;
  width: 100%;
}

/* Hero section */
#home {
  position: relative;
  width: 100%;
  min-height: 100vh;
  z-index: 10;
}

/* Tech stack integrated in Hero */
.hero-tech-stack {
  position: absolute !important;
  bottom: 60px !important;
  left: 0 !important;
  width: 100% !important;
  height: 60px !important;
  display: flex !important;
  align-items: center !important;
  justify-content: center !important;
  overflow: hidden !important;
  z-index: 15 !important;
}

.hero-tech-container {
  position: relative !important;
  width: 100% !important;
  height: 50px !important;
  display: flex !important;
  align-items: center !important;
  overflow: hidden !important;
}

.hero-tech-row {
  display: flex !important;
  align-items: center !important;
  gap: 4rem !important;
  animation: scroll-left-to-right 50s linear infinite !important;
  white-space: nowrap !important;
}

.hero-tech-item {
  display: flex !important;
  align-items: center !important;
  gap: 0.8rem !important;
  flex-shrink: 0 !important;
}

.hero-tech-symbol {
  font-size: 2rem !important; /* Bigger than small scroll, smaller than hero text */
  transition: all 0.3s ease !important;
  display: block !important;
  flex-shrink: 0 !important;
}

/* Individual icon colors */
.hero-tech-symbol.fa-python { color: #3776ab !important; }
.hero-tech-symbol.fa-js-square { color: #f7df1e !important; }
.hero-tech-symbol.fa-react { color: #61dafb !important; }
.hero-tech-symbol.fa-vue { color: #4fc08d !important; }
.hero-tech-symbol.fa-node-js { color: #339933 !important; }
.hero-tech-symbol.fa-aws { color: #ff9900 !important; }
.hero-tech-symbol.fa-docker { color: #2496ed !important; }
.hero-tech-symbol.fa-database { color: #47a248 !important; }
.hero-tech-symbol.fa-git-alt { color: #f05032 !important; }
.hero-tech-symbol.fa-github { color: #ffffff !important; }

.hero-tech-symbol:hover {
  transform: scale(1.1) !important;
  filter: brightness(1.2) !important;
}

.hero-tech-name {
  color: white !important;
  font-size: 0.9rem !important;
  font-weight: 500 !important;
  opacity: 0.9 !important;
  flex-shrink: 0 !important;
}

/* Other sections */
#about,
#projects,
#resume,
#contact {
  position: relative;
  width: 100%;
  z-index: 10;
  padding: 2rem 0;
  margin-top: 0;
}

/* Terminal interface */
.terminal-interface {
  position: relative;
  z-index: 50;
  width: 100%;
}

/* Password gate */
.password-gate {
  position: fixed !important;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 1000;
  background: #000;
}

/* Utility classes */
.section-padding {
  padding-left: 2rem;
  padding-right: 2rem;
}

/* Responsive design */
@media (max-width: 768px) {
  .section-padding {
    padding-left: 1rem;
    padding-right: 1rem;
  }
  
  .hero-tech-stack {
    bottom: 40px !important;
    height: 50px !important;
  }
  
  .hero-tech-symbol {
    font-size: 1.6rem !important;
  }
  
  .hero-tech-name {
    font-size: 0.8rem !important;
  }
  
  .hero-tech-row {
    gap: 3rem !important;
  }
}

@media (max-width: 480px) {
  .hero-tech-symbol {
    font-size: 1.4rem !important;
  }
  
  .hero-tech-name {
    font-size: 0.7rem !important;
  }
  
  .hero-tech-row {
    gap: 2.5rem !important;
  }
  
  .hero-tech-item {
    gap: 0.6rem !important;
  }
}

/* Left to right scrolling animation */
@keyframes scroll-left-to-right {
  0% {
    transform: translateX(-100%);
  }
  100% {
    transform: translateX(100%);
  }
}

/* Smooth scrolling */
html {
  scroll-behavior: smooth;
}
</style>