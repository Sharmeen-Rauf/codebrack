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

## Deploy on Vercel

1. **Push your code to GitHub** (if you haven’t already):
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
   git push -u origin main
   ```

2. **Connect to Vercel**:
   - Go to [vercel.com](https://vercel.com) and sign in (GitHub).
   - Click **Add New…** → **Project**.
   - Import your GitHub repo and select this project.
   - Leave **Framework Preset** as **Next.js** (auto-detected).
   - Click **Deploy**. Vercel will run `npm install` and `npm run build`.

3. **Optional – Vercel CLI**:
   ```bash
   npm i -g vercel
   vercel
   ```
   Follow the prompts and deploy.

## Stack

- Next.js 14 (App Router)
- React 18
- Tailwind CSS
- Three.js + @react-three/fiber + @react-three/drei
