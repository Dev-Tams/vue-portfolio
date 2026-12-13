<template>
  <FullPortfolio v-if="showFullPortfolio" />
  <HomePage v-else />
</template>

<script setup>
import FullPortfolio from './FullPortfolio.vue'
import HomePage from './HomePage.vue'

const showFullPortfolio = window.location.pathname.replace(/\/$/, '') === '/portfolio'
</script>
