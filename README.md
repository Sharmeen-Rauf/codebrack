# Bembex Lab

Next.js + React Three Fiber landing page with navbar and hero section.

## Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Add your assets

### Hero background video

1. Put your video in `public/` (e.g. `public/hero-bg.mp4`).
2. In `app/page.tsx`, pass the path to `Hero`:

```tsx
<Hero
  videoSrc="/hero-bg.mp4"
  videoPoster="/hero-poster.jpg"  // optional
/>
```

### Arc line

The glowing orange arc is drawn in **React Three Fiber** in `components/HeroArc.tsx`. You can:

- **Adjust the arc**: Edit the `QuadraticBezierCurve3` points in `HeroArc.tsx` to change shape/position.
- **Use your own arc**: Replace the contents of `HeroArc.tsx` with your geometry, or load a 3D model/curve and render it with the same orange material.

The arc is rendered inside the hero’s Canvas in `components/HeroScene.tsx`.

## Stack

- Next.js 14 (App Router)
- React 18
- Tailwind CSS
- Three.js + @react-three/fiber + @react-three/drei
