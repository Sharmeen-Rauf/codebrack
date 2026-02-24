"use client";

import dynamic from "next/dynamic";

const HeroScene = dynamic(() => import("./HeroScene").then((m) => ({ default: m.HeroScene })), {
  ssr: false,
  loading: () => <div className="absolute inset-0 z-[1]" />,
});

type HeroProps = {
  /** Path to your background video (e.g. /hero-bg.mp4). If not set, a dark gradient is used. */
  videoSrc?: string;
  /** Optional poster image for video */
  videoPoster?: string;
};

const HERO_DESCRIPTION =
  "Bembex Lab is the #1 USA digital marketing agency for results generated strategy, web design, content development, SEO, paid ads, social and more.";

export function Hero({ videoSrc, videoPoster }: HeroProps) {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-center overflow-hidden bg-black pt-16">
      {/* Background: video or fallback */}
      <div className="video-backdrop">
        {videoSrc ? (
          <video
            autoPlay
            muted
            loop
            playsInline
            poster={videoPoster}
            className="w-full h-full object-cover"
          >
            <source src={videoSrc} type="video/mp4" />
          </video>
        ) : (
          <div
            className="w-full h-full bg-gradient-to-b from-black via-black to-black/95"
            style={{
              backgroundImage: "radial-gradient(ellipse 80% 50% at 50% 40%, rgba(249,115,22,0.08) 0%, transparent 50%)",
            }}
          />
        )}
      </div>

      {/* Three.js arc (you can replace with your own arc line) */}
      <HeroScene />

      {/* Content */}
      <div className="relative z-10 px-6 max-w-4xl mx-auto">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white tracking-tight mb-2">
          Bembex Lab
        </h1>
        <p className="text-xl sm:text-2xl md:text-3xl text-white/95 font-medium mb-1">
          Full Service Digital Marketing
        </p>
        <p className="text-xl sm:text-2xl md:text-3xl text-white/95 font-medium mb-6">
          Company in USA
        </p>
        <p className="text-sm sm:text-base text-white/80 max-w-2xl mx-auto leading-relaxed">
          {HERO_DESCRIPTION}
        </p>
      </div>
    </section>
  );
}
