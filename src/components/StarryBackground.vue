<!-- filepath: src/components/StarryBackground.vue -->
<template>
  <canvas 
    ref="canvas" 
    class="fixed inset-0 w-full h-full pointer-events-none z-0"
  ></canvas>
</template>

<script>
export default {
  name: 'StarryBackground',
  data() {
    return {
      canvas: null,
      ctx: null,
      stars: [],
      planets: [],
      mouse: { x: 0, y: 0 },
      scroll: { x: 0, y: 0 },
      animationId: null,
      lastScrollY: 0,
      time: 0
    }
  },
  mounted() {
    this.canvas = this.$refs.canvas
    this.ctx = this.canvas.getContext('2d')
    
    this.resizeCanvas()
    this.createStars()
    this.createPlanets()
    this.animate()
    
    window.addEventListener('resize', this.resizeCanvas)
    window.addEventListener('mousemove', this.updateMouse)
    window.addEventListener('scroll', this.updateScroll)
  },
  beforeUnmount() {
    window.removeEventListener('resize', this.resizeCanvas)
    window.removeEventListener('mousemove', this.updateMouse)
    window.removeEventListener('scroll', this.updateScroll)
    if (this.animationId) {
      cancelAnimationFrame(this.animationId)
    }
  },
  methods: {
    resizeCanvas() {
      this.canvas.width = window.innerWidth
      this.canvas.height = window.innerHeight
    },
    createStars() {
      this.stars = []
      const numStars = 200
      
      for (let i = 0; i < numStars; i++) {
        this.stars.push({
          x: Math.random() * this.canvas.width,
          y: Math.random() * this.canvas.height,
          size: Math.random() * 2 + 0.5,
          opacity: Math.random() * 0.8 + 0.2,
          originalX: 0,
          originalY: 0,
          parallaxFactor: Math.random() * 0.5 + 0.1,
          scrollFactor: Math.random() * 0.3 + 0.1
        })
      }
      
      this.stars.forEach(star => {
        star.originalX = star.x
        star.originalY = star.y
      })
    },
    createPlanets() {
      this.planets = []
      const numPlanets = 8
      
      for (let i = 0; i < numPlanets; i++) {
        const centerX = Math.random() * this.canvas.width
        const centerY = Math.random() * this.canvas.height
        
        this.planets.push({
          centerX: centerX,
          centerY: centerY,
          originalCenterX: centerX,
          originalCenterY: centerY,
          radius: Math.random() * 150 + 100, // orbit radius
          size: Math.random() * 4 + 2, // planet size
          speed: (Math.random() * 0.02 + 0.01) * (Math.random() > 0.5 ? 1 : -1), // rotation speed
          angle: Math.random() * Math.PI * 2, // starting angle
          opacity: Math.random() * 0.6 + 0.3,
          color: this.getRandomPlanetColor(),
          parallaxFactor: Math.random() * 0.3 + 0.1,
          scrollFactor: Math.random() * 0.2 + 0.05
        })
      }
    },
    getRandomPlanetColor() {
      const colors = [
        'rgba(255, 200, 100, ', // golden
        'rgba(150, 200, 255, ', // blue
        'rgba(255, 150, 150, ', // reddish
        'rgba(200, 255, 200, ', // greenish
        'rgba(200, 200, 255, ', // purple-ish
        'rgba(255, 255, 200, ', // yellowish
      ]
      return colors[Math.floor(Math.random() * colors.length)]
    },
    updateMouse(event) {
      this.mouse.x = event.clientX
      this.mouse.y = event.clientY
    },
    updateScroll() {
      const currentScrollY = window.pageYOffset
      const scrollDelta = currentScrollY - this.lastScrollY
      
      this.scroll.y = currentScrollY * 0.5
      this.scroll.x += scrollDelta * 0.1
      
      this.lastScrollY = currentScrollY
    },
    animate() {
      this.time += 0.016 // roughly 60fps
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height)
      
      // Calculate parallax effects
      const centerX = this.canvas.width / 2
      const centerY = this.canvas.height / 2
      const mouseOffsetX = (this.mouse.x - centerX) * 0.01
      const mouseOffsetY = (this.mouse.y - centerY) * 0.01
      const scrollOffsetX = this.scroll.x * 0.02
      const scrollOffsetY = this.scroll.y * 0.01
      
      // Draw and animate stars
      this.stars.forEach(star => {
        const totalOffsetX = (mouseOffsetX * star.parallaxFactor * 10) + (scrollOffsetX * star.scrollFactor)
        const totalOffsetY = (mouseOffsetY * star.parallaxFactor * 10) + (scrollOffsetY * star.scrollFactor)
        
        star.x = star.originalX + totalOffsetX
        star.y = star.originalY + totalOffsetY
        
        // Wrap stars around screen
        if (star.x < -10) star.x = this.canvas.width + 10
        if (star.x > this.canvas.width + 10) star.x = -10
        if (star.y < -10) star.y = this.canvas.height + 10
        if (star.y > this.canvas.height + 10) star.y = -10
        
        const movement = Math.abs(totalOffsetX) + Math.abs(totalOffsetY)
        const dynamicOpacity = Math.min(star.opacity + movement * 0.01, 1)
        
        this.ctx.beginPath()
        this.ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2)
        this.ctx.fillStyle = `rgba(255, 255, 255, ${dynamicOpacity})`
        this.ctx.fill()
      })
      
      // Draw and animate planets
      this.planets.forEach(planet => {
        // Apply parallax to planet center
        const planetCenterOffsetX = (mouseOffsetX * planet.parallaxFactor * 5) + (scrollOffsetX * planet.scrollFactor)
        const planetCenterOffsetY = (mouseOffsetY * planet.parallaxFactor * 5) + (scrollOffsetY * planet.scrollFactor)
        
        planet.centerX = planet.originalCenterX + planetCenterOffsetX
        planet.centerY = planet.originalCenterY + planetCenterOffsetY
        
        // Update planet angle for rotation
        planet.angle += planet.speed
        
        // Calculate planet position
        const planetX = planet.centerX + Math.cos(planet.angle) * planet.radius
        const planetY = planet.centerY + Math.sin(planet.angle) * planet.radius
        
        // Only draw if planet is visible on screen
        if (planetX > -50 && planetX < this.canvas.width + 50 && 
            planetY > -50 && planetY < this.canvas.height + 50) {
          
          // Draw planet with subtle glow effect
          this.ctx.beginPath()
          this.ctx.arc(planetX, planetY, planet.size, 0, Math.PI * 2)
          this.ctx.fillStyle = planet.color + planet.opacity + ')'
          this.ctx.fill()
          
          // Add a subtle glow
          this.ctx.beginPath()
          this.ctx.arc(planetX, planetY, planet.size * 1.5, 0, Math.PI * 2)
          this.ctx.fillStyle = planet.color + (planet.opacity * 0.2) + ')'
          this.ctx.fill()
        }
      })
      
      this.animationId = requestAnimationFrame(this.animate)
    }
  }
}
</script>