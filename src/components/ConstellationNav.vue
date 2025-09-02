<!-- filepath: src/components/ConstellationNav.vue -->
<template>
  <div class="constellation-nav">
    <svg class="constellation-svg" viewBox="0 0 800 200">
      <!-- Constellation lines -->
      <path 
        v-for="line in constellationLines" 
        :key="line.id"
        :d="line.path"
        class="constellation-line"
        :class="{ active: activeSection === line.section }"
      />
      
      <!-- Navigation stars -->
      <circle
        v-for="star in navStars"
        :key="star.id"
        :cx="star.x"
        :cy="star.y"
        :r="star.size"
        class="nav-star"
        :class="{ active: activeSection === star.section }"
        @click="navigateTo(star.section)"
        @mouseenter="showLabel(star)"
        @mouseleave="hideLabel"
      />
      
      <!-- Star labels -->
      <text
        v-if="hoveredStar"
        :x="hoveredStar.x"
        :y="hoveredStar.y - 15"
        class="star-label"
        text-anchor="middle"
      >
        {{ hoveredStar.label }}
      </text>
    </svg>
  </div>
</template>

<script>
export default {
  name: 'ConstellationNav',
  data() {
    return {
      activeSection: 'home',
      hoveredStar: null,
      navStars: [
        { id: 1, x: 100, y: 100, size: 8, section: 'home', label: 'Home' },
        { id: 2, x: 250, y: 80, size: 6, section: 'about', label: 'About' },
        { id: 3, x: 400, y: 120, size: 7, section: 'projects', label: 'Projects' },
        { id: 4, x: 550, y: 90, size: 6, section: 'resume', label: 'Resume' },
        { id: 5, x: 700, y: 110, size: 8, section: 'contact', label: 'Contact' }
      ],
      constellationLines: [
        { id: 1, path: 'M100,100 L250,80 L400,120 L550,90 L700,110', section: 'all' }
      ]
    }
  },
  methods: {
    navigateTo(section) {
      this.activeSection = section
      document.getElementById(section)?.scrollIntoView({ behavior: 'smooth' })
    },
    showLabel(star) {
      this.hoveredStar = star
    },
    hideLabel() {
      this.hoveredStar = null
    }
  }
}
</script>

<style scoped>
.constellation-nav {
  position: fixed;
  top: 20px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 100;
}

.constellation-svg {
  width: 800px;
  height: 200px;
}

.constellation-line {
  stroke: rgba(255, 255, 255, 0.2);
  stroke-width: 1;
  fill: none;
  transition: stroke 0.3s ease;
}

.constellation-line.active {
  stroke: rgba(0, 255, 255, 0.8);
  stroke-width: 2;
}

.nav-star {
  fill: rgba(255, 255, 255, 0.6);
  cursor: pointer;
  transition: all 0.3s ease;
}

.nav-star:hover {
  fill: rgba(0, 255, 255, 1);
  filter: drop-shadow(0 0 10px rgba(0, 255, 255, 0.8));
}

.nav-star.active {
  fill: rgba(0, 255, 255, 1);
  filter: drop-shadow(0 0 15px rgba(0, 255, 255, 1));
}

.star-label {
  fill: white;
  font-size: 12px;
  font-weight: 500;
  pointer-events: none;
}
</style>