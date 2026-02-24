import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bembex Lab - Full Service Digital Marketing Company in USA",
  description:
    "Bembex Lab is the #1 USA digital marketing agency for results generated strategy, web design, content development, SEO, paid ads, social and more.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
