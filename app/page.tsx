import Navbar from "@/components/Navbar";
import { Hero } from "@/components/Hero";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero
        // Add your background video path when ready, e.g.:
        // videoSrc="/hero-bg.mp4"
        // videoPoster="/hero-poster.jpg"
      />
    </main>
  );
}
