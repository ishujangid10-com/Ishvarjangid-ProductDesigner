# Ishvar Jangid — Portfolio

React 18 + Vite + Tailwind CSS 3 + Framer Motion + Lenis (smooth scroll).

## Run

```powershell
$env:PATH = "D:\Ai Video Editor\engines\node;" + $env:PATH
npm run dev      # http://localhost:5173
npm run build    # static site in dist/ — upload to Netlify, Vercel, GitHub Pages, etc.
```

## Edit content

All text, links, projects, experience, skills and education are in **`src/data.js`**.

- **Instagram:** `INSTAGRAM_URL` in `src/data.js` — every Instagram link on the site uses it.
- **Portrait:** `public/ishvar-jangid.webp`, shown in `src/sections/About.jsx`. Replace the file (same name) to change it.
- **Project visuals:** coded mockups live in `src/components/Mockups.jsx`. To use real screenshots instead, drop images in `public/` and render an `<img>` in `ProjectVisual`.

## Resume

`public/Ishvar-Jangid-Resume.pdf` is generated from `resume/resume.html`. After editing the HTML, regenerate it with:

```powershell
& ".\resume\build-resume.ps1"
```

Or replace the PDF with your own file (keep the same name).
