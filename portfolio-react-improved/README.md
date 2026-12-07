# Yan Pich — Full Stack Developer Portfolio

A React + Vite rebuild of the original static HTML portfolio, repositioned around
full stack development (React.js, JavaScript, HTML, CSS, Java, Spring Boot, PHP, JWT, Hibernate).

## Getting started

```bash
npm install
npm run dev       # start local dev server
npm run build     # production build -> dist/
npm run preview   # preview the production build locally
```

## Project structure

```
src/
  components/      # Navbar, Hero, About, Skills, Projects, Contact, Footer, BackToTop
  data.js          # all portfolio content (profile, skills, projects, links)
  App.jsx          # page composition
  App.css          # component styles
  index.css        # design tokens + base styles
public/
  image/           # profile photos
  cv/MyCV.pdf      # downloadable resume
```

## Customizing content

Almost everything you'd want to change — name, bio, skills, projects, contact info,
social links — lives in `src/data.js`. Update the values there rather than editing
the components directly.

## Contact form

The contact form in `src/components/Contact.jsx` currently simulates sending a
message (no backend is wired up). To make it functional, connect it to a service
like Formspree, EmailJS, or your own API endpoint inside the `handleSubmit` function.

## Deploying

This is a standard Vite app — the production build in `dist/` can be deployed to
Netlify, Vercel, GitHub Pages, or any static host.
