<!-- filepath: src/components/Hero.vue -->
<template>
  <section id="home" class="min-h-screen flex flex-col justify-start pt-0 relative">
    <div class="w-full hero-content" :class="{ 'animate-entrance': showContent }">
      <!-- Increased text size with Apple font -->
      <div class="overflow-hidden whitespace-nowrap mb-2 w-full h-72 md:h-80 lg:h-96 xl:h-[28rem] flex items-center -mt-8">
        <div class="text-7xl md:text-8xl lg:text-9xl xl:text-[10rem] font-semibold slide-in-text">
          developer • engineer • creator • innovator • developer • engineer • creator • innovator • developer • engineer • creator • innovator • developer • engineer • creator • innovator •
        </div>
      </div>
      
      <!-- Much bigger profile image positioned left below text -->
      <div class="flex justify-start pl-8 md:pl-16 lg:pl-24 w-full">
        <div class="profile-image-container" @click="openAboutMe">
          <img 
            src="/profile.png"
            alt="Adamya Harit - Profile" 
            class="profile-image"
          />
          <div class="profile-overlay">
            <span class="profile-text">About Me</span>
          </div>
        </div>
      </div>
    </div>
    
    <!-- Full Page About Me -->
    <div v-if="showAboutMe" class="about-page">
      <div class="about-page-content">
        <!-- Navigation Bar -->
        <nav class="about-nav">
          <button class="back-btn" @click="closeAboutMe">
            <i class="fas fa-arrow-left"></i>
            Back to Portfolio
          </button>
        </nav>
        
        <!-- About Content -->
        <div class="about-main">
          <div class="about-hero">
            <div class="about-hero-content">
              <img src="/profile.png" alt="Profile" class="about-hero-img">
              <div class="about-hero-text">
                <h1>Adamya Harit</h1>
                <p class="about-hero-subtitle">Full-Stack Developer & AI Enthusiast</p>
                <p class="about-hero-description">
                  Passionate about creating innovative digital experiences and exploring the frontiers of artificial intelligence.
                </p>
              </div>
            </div>
          </div>
          
          <div class="about-sections">
            <section class="about-section">
              <h2>About Me</h2>
              <p>Hello! I'm Adamya Harit, a passionate Full-Stack Developer and AI Enthusiast who loves creating innovative digital experiences. With expertise spanning across multiple programming languages and modern frameworks, I bring ideas to life through clean, efficient code and thoughtful design.</p>
              <p>When I'm not coding, you'll find me exploring the latest tech trends, contributing to open-source projects, or experimenting with new frameworks and tools. I believe in continuous learning and staying at the forefront of technology.</p>
            </section>
            
            <section class="about-section">
              <h2>Core Technologies</h2>
              <div class="tech-grid">
                <div class="tech-category">
                  <h3>Frontend</h3>
                  <div class="tech-list">
                    <span class="tech-item">React</span>
                    <span class="tech-item">Vue.js</span>
                    <span class="tech-item">JavaScript</span>
                    <span class="tech-item">TypeScript</span>
                    <span class="tech-item">HTML5</span>
                    <span class="tech-item">CSS3</span>
                  </div>
                </div>
                <div class="tech-category">
                  <h3>Backend</h3>
                  <div class="tech-list">
                    <span class="tech-item">Python</span>
                    <span class="tech-item">Node.js</span>
                    <span class="tech-item">Java</span>
                    <span class="tech-item">C++</span>
                    <span class="tech-item">Express.js</span>
                    <span class="tech-item">Django</span>
                  </div>
                </div>
                <div class="tech-category">
                  <h3>Cloud & DevOps</h3>
                  <div class="tech-list">
                    <span class="tech-item">AWS</span>
                    <span class="tech-item">Docker</span>
                    <span class="tech-item">Terraform</span>
                    <span class="tech-item">Git</span>
                    <span class="tech-item">GitHub</span>
                    <span class="tech-item">CI/CD</span>
                  </div>
                </div>
                <div class="tech-category">
                  <h3>Database & AI</h3>
                  <div class="tech-list">
                    <span class="tech-item">MongoDB</span>
                    <span class="tech-item">PostgreSQL</span>
                    <span class="tech-item">Machine Learning</span>
                    <span class="tech-item">Data Structures</span>
                    <span class="tech-item">Algorithms</span>
                    <span class="tech-item">AI/ML</span>
                  </div>
                </div>
              </div>
            </section>
            
            <section class="about-section">
              <h2>What I Do</h2>
              <div class="services-grid">
                <div class="service-card">
                  <h3>Web Development</h3>
                  <p>Creating responsive, modern web applications with cutting-edge technologies and best practices.</p>
                </div>
                <div class="service-card">
                  <h3>AI & Machine Learning</h3>
                  <p>Developing intelligent solutions and implementing AI algorithms to solve complex problems.</p>
                </div>
                <div class="service-card">
                  <h3>Cloud Solutions</h3>
                  <p>Designing and deploying scalable cloud infrastructure using AWS and modern DevOps practices.</p>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'Hero',
  data() {
    return {
      showContent: false,
      showAboutMe: false
    }
  },
  mounted() {
    // Delay content appearance for smooth transition from wormhole
    setTimeout(() => {
      this.showContent = true
    }, 500)
  },
  methods: {
    openAboutMe() {
      this.showAboutMe = true
      document.body.style.overflow = 'hidden'
      
      // Hide header/navbar
      const navbar = document.querySelector('nav, .navbar, .header, header')
      if (navbar) {
        navbar.style.display = 'none'
      }
      
      // Emit event to parent component to hide header
      this.$emit('hide-header', true)
    },
    closeAboutMe() {
      this.showAboutMe = false
      document.body.style.overflow = 'auto'
      
      // Show header/navbar again
      const navbar = document.querySelector('nav, .navbar, .header, header')
      if (navbar) {
        navbar.style.display = 'block'
      }
      
      // Emit event to parent component to show header
      this.$emit('hide-header', false)
    }
  }
}
</script>

<style scoped>
.hero-content {
  opacity: 0;
  transform: translateY(50px) scale(0.95);
  transition: all 1.5s cubic-bezier(0.25, 0.46, 0.45, 0.94);
}

.hero-content.animate-entrance {
  opacity: 1;
  transform: translateY(0) scale(1);
}

.slide-in-text {
  animation: scroll-seamless 20s linear infinite;
  animation-delay: 0.5s;
  line-height: 0.9;
  display: flex;
  align-items: center;
  height: 100%;
  font-family: 'Helvetica Neue', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif;
  font-weight: 600;
  letter-spacing: -0.02em;
}

/* Profile image positioned left */
.profile-image-container {
  position: relative;
  width: 400px;
  height: 500px;
  cursor: pointer;
  border-radius: 20px;
  overflow: hidden;
  transition: all 0.4s ease;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.4);
  border: 3px solid rgba(255, 255, 255, 0.1);
}

.profile-image-container:hover {
  transform: translateY(-10px) scale(1.03);
  box-shadow: 0 30px 80px rgba(0, 0, 0, 0.6);
  border-color: rgba(100, 255, 218, 0.4);
}

.profile-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: all 0.4s ease;
  filter: brightness(0.9);
}

.profile-image-container:hover .profile-image {
  filter: brightness(1.1);
}

.profile-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(45deg, rgba(100, 255, 218, 0.8), rgba(0, 188, 212, 0.6));
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: all 0.4s ease;
}

.profile-image-container:hover .profile-overlay {
  opacity: 1;
}

.profile-text {
  color: white;
  font-size: 1.8rem;
  font-weight: 700;
  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.5);
  letter-spacing: 0.5px;
}

/* Full Page About Me */
.about-page {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: #000;
  z-index: 9999; /* Higher z-index to ensure it's above everything */
  animation: slideInFromRight 0.5s ease;
  overflow-y: auto;
}

.about-page-content {
  min-height: 100vh;
  background: linear-gradient(135deg, #000 0%, #1a1a1a 50%, #000 100%);
}

.about-nav {
  position: fixed; /* Changed from sticky to fixed */
  top: 0;
  left: 0;
  right: 0;
  background: rgba(0, 0, 0, 0.95);
  backdrop-filter: blur(15px);
  padding: 1.5rem 2rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  z-index: 10000; /* Highest z-index for navigation */
}

.back-btn {
  background: none;
  border: 1px solid rgba(100, 255, 218, 0.3);
  color: #64ffda;
  padding: 0.8rem 1.5rem;
  border-radius: 8px;
  cursor: pointer;
  font-size: 1rem;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.back-btn:hover {
  background: rgba(100, 255, 218, 0.1);
  border-color: #64ffda;
  transform: translateX(-5px);
}

.about-main {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
  padding-top: 5rem; /* Add top padding to account for fixed navigation */
}

.about-hero {
  padding: 4rem 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.about-hero-content {
  display: grid;
  grid-template-columns: 300px 1fr;
  gap: 4rem;
  align-items: center;
}

.about-hero-img {
  width: 300px;
  height: 300px;
  border-radius: 20px;
  object-fit: cover;
  border: 3px solid rgba(100, 255, 218, 0.3);
}

.about-hero-text h1 {
  font-size: 4rem;
  background: linear-gradient(45deg, #64ffda, #00bcd4);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 1rem;
}

.about-hero-subtitle {
  color: #64ffda;
  font-size: 1.8rem;
  font-weight: 500;
  margin-bottom: 1.5rem;
}

.about-hero-description {
  color: #e0e0e0;
  font-size: 1.3rem;
  line-height: 1.6;
}

.about-sections {
  padding: 4rem 0;
}

.about-section {
  margin-bottom: 4rem;
}

.about-section h2 {
  color: #64ffda;
  font-size: 2.5rem;
  margin-bottom: 2rem;
  border-bottom: 2px solid rgba(100, 255, 218, 0.3);
  padding-bottom: 0.5rem;
}

.about-section p {
  color: #e0e0e0;
  font-size: 1.2rem;
  line-height: 1.8;
  margin-bottom: 1.5rem;
}

.tech-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
}

.tech-category h3 {
  color: #fff;
  font-size: 1.5rem;
  margin-bottom: 1rem;
}

.tech-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.8rem;
}

.tech-item {
  background: linear-gradient(45deg, rgba(100, 255, 218, 0.1), rgba(0, 188, 212, 0.1));
  color: #64ffda;
  padding: 0.6rem 1.2rem;
  border-radius: 25px;
  font-size: 0.9rem;
  font-weight: 500;
  border: 1px solid rgba(100, 255, 218, 0.3);
  transition: all 0.3s ease;
}

.tech-item:hover {
  background: linear-gradient(45deg, rgba(100, 255, 218, 0.2), rgba(0, 188, 212, 0.2));
  transform: translateY(-2px);
}

.services-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
}

.service-card {
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.02));
  padding: 2rem;
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  transition: all 0.3s ease;
}

.service-card:hover {
  transform: translateY(-5px);
  border-color: rgba(100, 255, 218, 0.3);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
}

.service-card h3 {
  color: #64ffda;
  font-size: 1.5rem;
  margin-bottom: 1rem;
}

.service-card p {
  color: #e0e0e0;
  line-height: 1.6;
}

/* Animations */
@keyframes scroll-seamless {
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(-25%);
  }
}

@keyframes slideInFromRight {
  from {
    transform: translateX(100%);
  }
  to {
    transform: translateX(0);
  }
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .slide-in-text {
    line-height: 0.8;
    letter-spacing: -0.01em;
  }
  
  .profile-image-container {
    width: 350px;
    height: 450px;
  }
  
  .about-hero-content {
    grid-template-columns: 1fr;
    text-align: center;
    gap: 2rem;
  }
  
  .about-hero-img {
    width: 250px;
    height: 250px;
    margin: 0 auto;
  }
  
  .about-hero-text h1 {
    font-size: 3rem;
  }
  
  .tech-grid {
    grid-template-columns: 1fr;
  }
  
  .services-grid {
    grid-template-columns: 1fr;
  }
  
  .about-main {
    padding-top: 4rem; /* Reduced for mobile */
  }
}

@media (max-width: 480px) {
  .slide-in-text {
    line-height: 0.7;
    letter-spacing: 0;
  }
  
  .profile-image-container {
    width: 300px;
    height: 380px;
  }
  
  .about-main {
    padding: 3rem 1rem 0;
  }
  
  .about-hero-text h1 {
    font-size: 2.5rem;
  }
  
  .about-nav {
    padding: 1rem;
  }
}
</style>