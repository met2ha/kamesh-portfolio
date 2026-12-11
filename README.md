# Kamesh M — Portfolio

React (JavaScript) + CSS, built with Vite.

## Run locally

```
npm install
npm run dev
```

Then open http://localhost:5173

## Build

```
npm run build
```

The finished site goes into `dist/`.

## Structure

```
index.html              page shell (fonts, meta, hidden Netlify form)
public/assets/          project images and Kamesh_M_Resume.pdf
src/
  main.jsx              entry: loads the CSS and mounts the app
  App.jsx               page layout, in section order
  data.js               projects, work cards, journey, skills, ticker words
  styles/
    variables.css       colours, fonts, sizes
    base.css            reset, typography, section layout
    components.css      loader, cursor, nav, buttons, ticker, phone
    sections.css        hero, about, work, case study, journey, skills, contact, modal
    responsive.css      tablet and mobile
  components/
    Loader.jsx          loading counter
    Cursor.jsx          custom cursor
    Toast.jsx           small pop-up messages
    Nav.jsx             header, active link, mobile menu
    Hero.jsx            headline reveal, phone app carousel, clock, ticker
    About.jsx           about text and counters
    Work.jsx            work filters and project pop-up
    Inside.jsx          Dac-Diag case study scroll
    Journey.jsx         journey slideshow
    Skills.jsx          skill presets
    Contact.jsx         email copy, Netlify form
    Footer.jsx
    Reveal.jsx          fade-in on scroll
    CountUp.jsx         number counters
  hooks/useInView.js    "is this on screen yet?"
  lib/                  shared helpers (animation loop, word splitting, toast)
netlify.toml            build settings for Netlify
```

## Deploy to Netlify

Netlify reads `netlify.toml`: build command `npm run build`, publish folder `dist`.

- Connected to GitHub: every push deploys automatically.
- Manual deploy: run `npm run build`, then drag the `dist` folder into Netlify.

Forms: the contact form is detected through the hidden copy in `index.html`.
Turn on form detection and the email notification to m.kamesh0504@gmail.com in Netlify if not done already.

## Update content

- Text for projects, journey and skills: `src/data.js`
- Other text: the matching file in `src/components/`
- Colours and fonts: `src/styles/variables.css`
- Images: replace the files in `public/assets/img/` (same file names)
- Résumé: replace `public/assets/Kamesh_M_Resume.pdf`
