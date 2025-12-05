# SamuelTosinWealth.online — 3D Portfolio (Scaffold)

This repository is a scaffold for a premium immersive 3D portfolio built with Vite, Three.js, GSAP, Theatre.js, Lenis, and a single fullscreen WebGL canvas.

Project status: scaffolded — core folders and files created. Shader and texture folders exist but are intentionally empty for now.

Project layout (important files/folders):

- `index.html` — HTML shell and DOM overlay sections
- `src/main.js` — app bootstrap, Lenis + GSAP + Theatre hooks
- `src/styles/main.css` — minimal styling and overlay layout
- `src/world/` — `World.js`, `CameraRailSystem.js`
- `src/scenes/` — `BaseWorld.js` and per-section worlds
- `src/postprocessing/` — postprocessing pipeline scaffold (empty stubs)
- `src/shaders/` — (empty) place GLSL files here when ready

- `public/assets/` — canonical structured asset root for production-ready compressed assets
	- `public/assets/models/` — canonical models folder for GLB/GLTF (production-ready)
	- `public/assets/draco/` — DRACO-compressed assets (or decoder support files)
	- `public/assets/ktx2/` — GPU-compressed KTX2 textures (preferred for performance)
	- `public/assets/textures/` — original or fallback textures (PNG/JPEG)
	- `public/assets/hdr/` — environment/HDRI maps for lighting

Quick start (Windows PowerShell):

```powershell
cd c:\Users\tosin\Downloads\samy
npm install
npm run dev
```

Notes & next steps:

- Shader and texture files were not added per instruction — folders created only.
- If you want, I can: add placeholder GLSL files, add example compressed textures, wire up `postprocessing` implementation, or install and run the dev server now.
- To run a production build: `npm run build` and preview with `npm run preview`.

If you'd like, I can now install dependencies and run the dev server, or proceed to add shader placeholders and example compressed textures. Which should I do next?