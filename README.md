# LUMEN — Cinematic Car Showcase

A scroll-driven, cinematic car showcase site inspired by ORYZO-style product storytelling: headlight ignition intro → 3D scroll-driven reveal → performance stats → exterior/interior tours → live color configurator → specs → test-drive booking.

## Stack

- **Next.js 15** (App Router) + **TypeScript**
- **Tailwind CSS** for styling / design tokens
- **Framer Motion** for 2D UI animation (hero ignition, stat counters, section reveals)
- **GSAP + ScrollTrigger** for scroll-progress tracking that drives the 3D camera
- **React Three Fiber + drei + Three.js** for the 3D scene (placeholder car model, camera rig, configurator viewer)
- **Lenis** for smooth scrolling
- **Zustand** for shared state (paint color, doors, headlights, scroll progress)

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

To verify before shipping:

```bash
npx tsc --noEmit
npx eslint .
npm run build
```

## Project structure

```
app/
 ├── layout.tsx        Root layout, fonts, SmoothScroll wrapper
 ├── page.tsx           Assembles every section in order
 └── globals.css        Design tokens, HUD label utility, keyframes

components/
 ├── Navbar/            Transparent → solid-on-scroll nav
 ├── Hero/               Headlight ignition intro sequence
 ├── CarReveal/          Scroll-driven 3D camera reveal (the centerpiece)
 │   ├── CarModel.tsx     Placeholder car built from primitives
 │   ├── CameraRig.tsx    Keyframed scroll camera path
 │   ├── CarCanvas.tsx    R3F <Canvas> scene setup
 │   └── CarReveal.tsx    Sticky canvas + GSAP ScrollTrigger + stage labels
 ├── Performance/        Animated 0-100 / HP / top speed counters
 ├── Exterior/           Design detail callouts
 ├── Interior/           Door-open toggle synced to the 3D model
 ├── Configurator/       Paint color picker with live orbit-controlled preview
 ├── Specs/              Spec sheet
 ├── Booking/            Multi-step test drive booking flow
 └── Footer/

store/
 └── useCarStore.ts     Zustand store: paint color, doors, headlights, scroll progress
```

## Swapping in a real 3D model

`CarModel.tsx` is intentionally built from primitive Three.js geometry (boxes, cylinders, spheres) so the whole site works with **zero external assets**. When a real model is ready:

1. Drop the `.glb` into `public/models/`.
2. In `CarModel.tsx`, replace the primitive geometry with `useGLTF('/models/your-car.glb')` from `@react-three/drei`.
3. Keep the same prop/store wiring (`activeColor`, `lightsOn`, `doorsOpen`) — apply `activeColor.hex` to the body material(s) in the loaded scene graph, and drive door/light nodes the same way.
4. Everything else (camera rig, configurator, ScrollTrigger) works unchanged since it only depends on the `<CarModel />` component's public behavior, not its internals.

## Design notes

- Palette, type (Big Shoulders Display / Inter / JetBrains Mono), and the "HUD label" data-readout styling are defined as reusable tokens in `tailwind.config.ts` and `globals.css`.
- The headlight-ignition-in-darkness motif in the Hero section is the deliberate signature moment — reflected later in the amber accent color and the CarModel's actual emissive headlights so the transition from Hero into the 3D reveal feels continuous.
- Reduced-motion is respected globally via a `prefers-reduced-motion` media query in `globals.css`.

## Known follow-ups (left as scaffolding rather than fully built)

- **360° Viewer** section from the original spec is functionally covered by the Configurator's orbit-controls canvas; a dedicated full-screen `Viewer360` component (wheel-style toggle, per-angle hotspots) can be split out from `Configurator/` if you want it as its own scroll stop.
- **Gallery** section (image/video grid) isn't built yet — add `components/Gallery/Gallery.tsx` and drop it into `app/page.tsx`.
- Loading screen before the Hero (asset preloader) isn't implemented; add one once real `.glb`/textures are in place and preload time is non-trivial.
