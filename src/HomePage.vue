<template>
  <div class="regal-page">
    <header class="regal-header">
      <a class="regal-nav-link regal-connect" href="mailto:tammyalemu@gmail.com">Connect <span aria-hidden="true">↗</span></a>
      <a class="regal-nav-link regal-full-link" href="/portfolio">Full portfolio <span aria-hidden="true">↗</span></a>
    </header>

    <main>
      <section class="regal-hero" aria-labelledby="regal-title">
        <figure class="regal-portrait">
          <svg class="regal-crown" viewBox="0 0 48 36" aria-hidden="true">
            <path d="M5 10 15 18 24 5l9 13 10-8-5 21H10L5 10Z" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" />
            <path d="M11 26h26" stroke="currentColor" stroke-linecap="round" stroke-width="2" />
            <circle cx="24" cy="5" r="2" fill="currentColor" />
          </svg>
          <div class="regal-portrait-frame">
            <img src="/images/avi.png" alt="Portrait of Tammy Alemu" width="400" height="400" fetchpriority="high">
          </div>
        </figure>
        <h1 id="regal-title">Tammy Alemu</h1>
        <p class="regal-role">Backend engineer <span aria-hidden="true">/</span> systems builder</p>
        <p class="regal-intro">I build dependable APIs and infrastructure for products with real-world rules. I’ve worked on payment and dining products, and led a small engineering team.</p>
        <p class="regal-location">Based in Lagos, Nigeria. Working with Go, PHP, and PostgreSQL.</p>
      </section>

      <section class="regal-work" aria-labelledby="regal-work-title">
        <div class="regal-work-heading">
          <h2 id="regal-work-title">Selected projects</h2>
          <p>Scroll to explore</p>
        </div>
        <ul class="regal-project-row" tabindex="0" aria-label="Selected projects. Scroll horizontally to see all projects.">
          <li v-for="project in projects" :key="project.title" class="regal-project">
            <a :href="project.url" target="_blank" rel="noopener noreferrer">{{ project.title }} <span aria-hidden="true">↗</span></a>
            <p>{{ project.description }}</p>
          </li>
        </ul>
      </section>
    </main>
  </div>
</template>

<script setup>
import { projects } from './components/js/projects.js'
</script>
