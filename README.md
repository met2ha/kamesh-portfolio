# Kamesh M — Portfolio

Static site: HTML, CSS and vanilla JavaScript. No build step.

## Structure

```
index.html
css/
  variables.css    colours, fonts, sizes
  base.css         reset, typography, section layout
  components.css   loader, cursor, nav, buttons, ticker, phone
  sections.css     hero, about, work, case study, journey, skills, contact, modal
  responsive.css   tablet and mobile
js/
  utils.js         shared helpers (KM namespace)
  data.js          project details for the pop-up
  loader.js        loading counter
  cursor.js        custom cursor
  hero.js          headline reveal, phone app carousel, clock
  reveal.js        nav, scroll reveals, counters, ticker
  work.js          work filters and project pop-up
  journey.js       journey slideshow
  skills.js        skill presets
  inside.js        Dac-Diag case study scroll
  contact.js       email copy, Netlify form
  main.js          starts everything
assets/
  img/             project images (mockups)
  Kamesh_M_Resume.pdf
netlify.toml
```

## Run locally

Open `index.html` in a browser, or run `npx serve .`

## Deploy to Netlify

1. Netlify → Add new project → Deploy manually → drag this folder in.
2. Forms → Enable form detection, then deploy again.
3. Project configuration → Notifications → Form submission notifications → Add email notification
   → m.kamesh0504@gmail.com.

## Update content

- Text: `index.html`
- Colours and fonts: `css/variables.css`
- Project images: replace the files in `assets/img/` with real screenshots (same file names, 3:2 ratio).
- Résumé: replace `assets/Kamesh_M_Resume.pdf`.
