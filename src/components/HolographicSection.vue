<!-- filepath: src/components/HolographicSection.vue -->
<template>
  <div class="holographic-container" @mousemove="updateMouse">
    <div 
      class="holographic-content"
      :style="holographicStyle"
    >
      <slot />
    </div>
    <div class="holographic-grid"></div>
  </div>
</template>

<script>
export default {
  name: 'HolographicSection',
  data() {
    return {
      mouseX: 0,
      mouseY: 0
    }
  },
  computed: {
    holographicStyle() {
      const rotateX = (this.mouseY - 0.5) * 10
      const rotateY = (this.mouseX - 0.5) * -10
      return {
        transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`
      }
    }
  },
  methods: {
    updateMouse(event) {
      const rect = event.currentTarget.getBoundingClientRect()
      this.mouseX = (event.clientX - rect.left) / rect.width
      this.mouseY = (event.clientY - rect.top) / rect.height
    }
  }
}
</script>

<style scoped>
.holographic-container {
  position: relative;
  perspective: 1000px;
  margin: 2rem 0;
}

.holographic-content {
  background: linear-gradient(135deg, rgba(0, 255, 255, 0.1), rgba(255, 0, 255, 0.1));
  border: 1px solid rgba(0, 255, 255, 0.3);
  backdrop-filter: blur(10px);
  padding: 2rem;
  border-radius: 12px;
  transition: transform 0.1s ease-out;
  box-shadow: 
    0 0 20px rgba(0, 255, 255, 0.2),
    inset 0 0 20px rgba(255, 255, 255, 0.05);
}

.holographic-grid {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-image: 
    linear-gradient(rgba(0, 255, 255, 0.1) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0, 255, 255, 0.1) 1px, transparent 1px);
  background-size: 20px 20px;
  pointer-events: none;
  border-radius: 12px;
}
</style>