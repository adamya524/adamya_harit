<!-- filepath: src/components/MorphingGeometry.vue -->
<template>
  <canvas ref="canvas" class="fixed top-0 left-0 w-full h-full pointer-events-none z-10 opacity-30"></canvas>
</template>

<script>
export default {
  name: 'MorphingGeometry',
  data() {
    return {
      canvas: null,
      ctx: null,
      particles: [],
      time: 0,
      animationId: null
    }
  },
  mounted() {
    this.initCanvas()
    this.createParticles()
    this.animate()
    window.addEventListener('resize', this.handleResize)
  },
  beforeUnmount() {
    if (this.animationId) {
      cancelAnimationFrame(this.animationId)
    }
    window.removeEventListener('resize', this.handleResize)
  },
  methods: {
    initCanvas() {
      this.canvas = this.$refs.canvas
      this.ctx = this.canvas.getContext('2d')
      this.canvas.width = window.innerWidth
      this.canvas.height = window.innerHeight
    },
    createParticles() {
      this.particles = []
      const numParticles = 50
      
      for (let i = 0; i < numParticles; i++) {
        this.particles.push({
          x: Math.random() * this.canvas.width,
          y: Math.random() * this.canvas.height,
          baseX: Math.random() * this.canvas.width,
          baseY: Math.random() * this.canvas.height,
          size: Math.random() * 3 + 1,
          angle: Math.random() * Math.PI * 2,
          speed: Math.random() * 0.02 + 0.01,
          amplitude: Math.random() * 50 + 20
        })
      }
    },
    animate() {
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height)
      this.time += 0.01
      
      this.particles.forEach((particle, index) => {
        // Update particle position with floating motion
        particle.angle += particle.speed
        particle.x = particle.baseX + Math.cos(particle.angle) * particle.amplitude
        particle.y = particle.baseY + Math.sin(particle.angle * 0.7) * particle.amplitude * 0.5
        
        // Draw particle
        this.ctx.beginPath()
        this.ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2)
        this.ctx.fillStyle = `rgba(0, 150, 255, ${0.3 + Math.sin(this.time + index) * 0.2})`
        this.ctx.fill()
        
        // Draw connections between nearby particles
        for (let j = index + 1; j < this.particles.length; j++) {
          const other = this.particles[j]
          const distance = Math.sqrt(
            Math.pow(particle.x - other.x, 2) + 
            Math.pow(particle.y - other.y, 2)
          )
          
          if (distance < 100) {
            this.ctx.beginPath()
            this.ctx.moveTo(particle.x, particle.y)
            this.ctx.lineTo(other.x, other.y)
            this.ctx.strokeStyle = `rgba(0, 150, 255, ${0.1 * (1 - distance / 100)})`
            this.ctx.lineWidth = 1
            this.ctx.stroke()
          }
        }
      })
      
      this.animationId = requestAnimationFrame(this.animate)
    },
    handleResize() {
      this.canvas.width = window.innerWidth
      this.canvas.height = window.innerHeight
      this.createParticles()
    }
  }
}
</script>