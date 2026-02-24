"use client";

import dynamic from "next/dynamic";

const HeroScene = dynamic(
  () => import("./HeroScene").then((m) => ({ default: m.HeroScene })),
  {
    ssr: false,
    loading: () => <div className="absolute inset-0 z-[1]" />,
  }
);

type HeroProps = {
  videoSrc?: string;
  videoPoster?: string;
};

const HERO_DESCRIPTION =
  "Bembex Lab is the #1 USA digital marketing agency for results generated strategy, web design, content development, SEO, paid ads, social and more.";

export function Hero({ videoSrc, videoPoster }: HeroProps) {
  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center text-center overflow-hidden pt-16"
      style={{ background: "var(--bg-base)" }}
    >
      {/* Background: video or gradient + particles */}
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
          <>
            <div className="hero-gradient absolute inset-0" />
            <div className="hero-particles" aria-hidden />
          </>
        )}
      </div>

      {/* Arc (Three.js) */}
      <HeroScene />

      {/* Content – typography from spec */}
      <div className="relative z-10 px-6 max-w-4xl mx-auto">
        <h1
          className="font-bold tracking-tight mb-2"
          style={{
            color: "var(--text-heading)",
            fontSize: "clamp(2.5rem, 5vw, 3.75rem)",
            lineHeight: 1.1,
            letterSpacing: "-0.02em",
          }}
        >
          Bembex Lab
        </h1>
        <p
          className="font-semibold mb-1"
          style={{
            color: "var(--text-sub)",
            fontSize: "clamp(1.25rem, 2.5vw, 1.875rem)",
            lineHeight: 1.25,
          }}
        >
          Full Service Digital Marketing
        </p>
        <p
          className="font-semibold mb-6"
          style={{
            color: "var(--text-sub)",
            fontSize: "clamp(1.25rem, 2.5vw, 1.875rem)",
            lineHeight: 1.25,
          }}
        >
          Company in USA
        </p>
        <p
          className="max-w-2xl mx-auto"
          style={{
            color: "var(--text-body)",
            fontSize: "clamp(0.9375rem, 1.5vw, 1rem)",
            lineHeight: 1.6,
          }}
        >
          {HERO_DESCRIPTION}
        </p>
      </div>
    </section>
  );
}
