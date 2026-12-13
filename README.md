# Tammy Alemu — portfolio

A compact portfolio for backend engineering work: background, selected projects, tools, and contact details.

The portrait-led home page is the short introduction. The detailed portfolio is available at `/portfolio`; the Vercel rewrite keeps that link working on direct visits and refreshes.

## Run locally

```sh
npm install
npm run dev
```

Create a production build with `npm run build`.

## Update the portfolio

- Edit the project title, description, and destination in `src/components/js/projects.js`.
- Keep each project illustration in `public/images/projects/` and point its `image` field to that local file. The illustrations are explanatory diagrams, so they do not depend on a third-party screenshot service.
- Edit the tools list in `src/components/js/skills.js`.
- Edit the short introduction and biography in `src/App.vue`.
- Set `VITE_CV_URL` in the deployment environment to show the CV link.

The site uses locally hosted Ubuntu Sans and the palette and layout tokens in `src/style.css`.
