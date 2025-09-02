<template>
  <div class="project-card bg-gray-800 text-white rounded-lg shadow-lg overflow-hidden transition-transform transform hover:scale-105">
    <img :src="project.image" alt="Project Image" class="w-full h-48 object-cover" />
    <div class="p-4">
      <h3 class="text-xl font-bold">{{ project.title }}</h3>
      <p class="mt-2">{{ project.description }}</p>
      <div class="mt-4 flex justify-between">
        <a :href="project.liveLink" target="_blank" class="text-blue-400 hover:underline">View Live</a>
        <a :href="project.githubLink" target="_blank" class="text-blue-400 hover:underline">GitHub</a>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    project: {
      type: Object,
      required: true
    }
  }
}
</script>

<style scoped>
.project-card {
  transition: transform 0.3s ease;
}
</style>