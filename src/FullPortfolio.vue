<template>
  <div class="site-shell">
    <a class="return-to-regal" href="/">← Back to portrait page</a>
    <NavBar />
    <main class="page-wrap">
      <section id="top" class="hero" aria-labelledby="intro-title">
        <div class="hero-copy">
          <p class="availability"><span aria-hidden="true"></span> Backend engineer in Lagos, Nigeria</p>
          <h1 id="intro-title">I build systems<br class="wide-break"> that <span class="proof-mark">hold up.</span></h1>
          <p class="hero-summary">I’m Tammy Alemu, a backend engineer focused on APIs, payment flows, and infrastructure. I work on the parts that need to stay dependable after launch.</p>
          <div class="hero-actions">
            <a class="button button-primary" href="#projects">Explore selected work <span aria-hidden="true">↘</span></a>
            <a v-if="cv" class="text-link" :href="cv" target="_blank" rel="noopener noreferrer">View my CV <span aria-hidden="true">↗</span></a>
            <a class="text-link" href="mailto:tammyalemu@gmail.com">Start a conversation <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <figure class="portrait-block">
          <img src="/images/avi.png" alt="Portrait of Tammy Alemu" width="400" height="400" fetchpriority="high">
          <figcaption><strong>Tamarankuro “Tammy” Alemu</strong><span>Backend engineer based in Nigeria</span></figcaption>
          <span class="portrait-index" aria-hidden="true">TA / NG</span>
        </figure>
      </section>

      <section id="about" class="about-section section-space" aria-labelledby="about-heading">
        <div class="section-heading"><h2 id="about-heading">How I work</h2><p>Practical engineering, with the business context in view.</p></div>
        <div class="about-layout">
          <div class="about-copy">
            <p>I work on backend systems where money, business rules, and software meet. My experience includes a startup building payment and dining products, where I also led a small engineering team.</p>
            <p>I began in frontend development, then moved toward the services behind the interface: APIs, data, and the infrastructure that keeps a product running. I value clear boundaries, careful handling of state, and systems a team can keep working on.</p>
            <p>Much of my company work is confidential. The projects below are public work and experiments I can share. I also write about what I’m learning on <a class="inline-link" href="https://medium.com/@tammyalemu" target="_blank" rel="noopener noreferrer">Medium <span aria-hidden="true">↗</span></a>.</p>
          </div>
          <aside class="working-note"><h3>Where I’m useful</h3><ul><li>Payment flows and finance systems</li><li>API and service design</li><li>Backend reliability and infrastructure</li></ul><p class="favorite-note">Current language of choice <strong>Go</strong></p></aside>
        </div>
      </section>

      <section id="projects" class="work-section section-space" aria-labelledby="projects-heading">
        <div class="section-heading"><h2 id="projects-heading">Selected work</h2><p>Products and experiments. Diagrams explain the idea; links open the project or source.</p></div>
        <div class="project-list"><ProjectCard v-for="project in projects" :key="project.title" v-bind="project" /></div>
      </section>

      <section id="skills" class="skills-section section-space" aria-labelledby="skills-heading">
        <div class="section-heading"><h2 id="skills-heading">Tools I use</h2><p>A working set shaped by the systems I build.</p></div>
        <ul class="skills-list"><li v-for="skill in skills" :key="skill.alt"><img :src="skill.image" :alt="skill.alt" width="32" height="32"><span>{{ skill.alt }}</span></li></ul>
      </section>
    </main>
    <FooterCard />
  </div>
</template>

<script setup>
import ProjectCard from './components/projectCard.vue'
import { projects } from './components/js/projects.js'
import { skills } from './components/js/skills.js'
import NavBar from './components/NavBar.vue'
import FooterCard from './components/FooterCard.vue'

const cv = import.meta.env.VITE_CV_URL
</script>
