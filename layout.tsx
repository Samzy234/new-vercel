import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["300", "400"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Oyelade Abdulsamad Taiwo — Architecture & UI/UX Design",
  description:
    "Architect and UI/UX designer based in Lagos, Nigeria. I design physical spaces and digital experiences — from structural systems to product interfaces.",
  keywords: ["architecture", "UI/UX", "design", "Lagos", "Nigeria", "portfolio"],
  authors: [{ name: "Oyelade Abdulsamad Taiwo" }],
  openGraph: {
    title: "Oyelade Abdulsamad Taiwo — Architecture & UI/UX Design",
    description:
      "Architect and UI/UX designer. Work at the intersection of physical and digital space.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} font-body antialiased bg-paper text-ink`}
      >
        {children}
      </body>
    </html>
  );
}
