<template>
  <article class="project-card">
    <a class="project-image-link" :href="url" target="_blank" rel="noopener noreferrer" :aria-label="`Open ${title}`">
      <img :src="image" :alt="`${title}: an explanatory diagram of the project`" width="1200" height="675" loading="lazy">
    </a>
    <div class="project-copy">
      <h3><a :href="url" target="_blank" rel="noopener noreferrer">{{ title }} <span aria-hidden="true">↗</span></a></h3>
      <p>{{ description }}</p>
      <a class="project-action" :href="url" target="_blank" rel="noopener noreferrer">View project <span aria-hidden="true">↗</span></a>
    </div>
  </article>
</template>

<script setup>
defineProps(['url', 'image', 'title', 'description'])
</script>
