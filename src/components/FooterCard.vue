<template>
  <footer id="contact" class="site-footer">
    <div class="footer-inner">
      <div class="footer-copy">
        <h2>Good systems start with a conversation.</h2>
        <p>I’m open to thoughtful conversations about backend engineering, finance products, and the work behind dependable services.</p>
        <a class="footer-email" href="mailto:tammyalemu@gmail.com">Email Tammy Alemu <span aria-hidden="true">↗</span></a>
      </div>
      <ul class="footer-social" aria-label="Social profiles">
        <li><a href="https://github.com/dev-tams" target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a></li>
        <li><a href="https://linkedin.com/in/tammyalemu" target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden="true">↗</span></a></li>
        <li><a href="https://x.com/tammyalemu" target="_blank" rel="noopener noreferrer">X <span aria-hidden="true">↗</span></a></li>
      </ul>
    </div>
    <div class="footer-bottom footer-inner"><p>Tammy Alemu</p><p>© {{ year }}</p></div>
  </footer>
</template>

<script setup>
const year = new Date().getFullYear()
</script>

<style scoped>
.footer-social { display: grid; gap: .5rem; min-width: 150px; margin: 0; padding: 0; list-style: none; }
.footer-social a { display: inline-flex; min-height: 44px; align-items: center; justify-content: space-between; gap: 1rem; color: #f3f7f7; text-decoration-color: #859899; text-underline-offset: .25em; }
.footer-social a:hover { color: #e3f2d8; }
.footer-bottom { align-items: center; }
@media (max-width: 760px) { .footer-social { display: flex; flex-wrap: wrap; gap: 1.25rem; margin-top: 2rem; } }
</style>
