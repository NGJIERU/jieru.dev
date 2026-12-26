# jieru.dev

My personal website: two projects told as scroll animations, and a tool that matches my experience to a job description.

Plain HTML, CSS and JavaScript. No build step, no libraries, no tracking.

## Run it

```bash
python3 -m http.server 8000 --directory site
```

Then open <http://localhost:8000>.

## What is where

| File | What it does |
|---|---|
| `site/index.html` | The page and its text |
| `site/data.js` | My experience, skills and interview questions. Edit this to update the job match |
| `site/style.css` | The design. All colours are at the top |
| `site/scenes.js` | The two scroll animations |
| `site/app.js` | The job match. It runs in the browser and sends nothing anywhere |

The font is [Geist](https://github.com/vercel/geist-font), under the SIL Open Font License (`site/geist-LICENSE.txt`).
