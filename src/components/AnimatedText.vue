<template>
  <div class="flex justify-center items-center h-full">
    <h1 class="text-4xl font-bold text-white animate-fade-in">
      <span v-for="(word, index) in words" :key="index" class="inline-block">
        {{ word }}
      </span>
    </h1>
  </div>
</template>

<script>
export default {
  data() {
    return {
      words: ['Developer', 'Data Scientist', 'Engineer'],
    };
  },
  mounted() {
    this.animateText();
  },
  methods: {
    animateText() {
      const spans = document.querySelectorAll('h1 span');
      spans.forEach((span, index) => {
        setTimeout(() => {
          span.classList.add('opacity-100');
        }, index * 1000);
      });
    },
  },
};
</script>

<style scoped>
h1 span {
  opacity: 0;
  transition: opacity 0.5s ease-in-out;
}
</style>