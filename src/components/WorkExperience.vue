<template>
  <section class="work-experience py-10">
    <h2 class="text-3xl font-bold text-center mb-6">Work Experience</h2>
    <div class="flex flex-col items-center">
      <div v-for="job in experience" :key="job.id" class="relative group mb-6 w-full max-w-md">
        <div class="bg-gray-800 text-white p-4 rounded-lg shadow-lg transition-transform transform group-hover:scale-105">
          <h3 class="text-xl font-semibold">{{ job.title }}</h3>
          <p class="text-sm">{{ job.company }}</p>
          <p class="text-gray-400">{{ job.dates }}</p>
          <p class="mt-2">{{ job.description }}</p>
        </div>
        <img v-if="job.logo" :src="job.logo" alt="Company Logo" class="absolute top-0 left-0 w-16 h-16 rounded-full border-2 border-gray-600 transform -translate-y-8 transition-opacity opacity-0 group-hover:opacity-100" />
      </div>
    </div>
  </section>
</template>

<script>
import experience from '../data/experience.js';

export default {
  name: 'WorkExperience',
  data() {
    return {
      experience
    };
  }
};
</script>

<style scoped>
.work-experience {
  background-color: #1a1a1a;
}
</style>