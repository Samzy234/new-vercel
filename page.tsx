import Cursor from "@/components/ui/Cursor";
import GridBackground from "@/components/ui/GridBackground";
import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import Marquee from "@/components/sections/Marquee";
import Architecture from "@/components/sections/Architecture";
import UIUX from "@/components/sections/UIUX";
import Process from "@/components/sections/Process";
import Skills from "@/components/sections/Skills";
import About from "@/components/sections/About";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Cursor />
      <GridBackground />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Architecture />
        <UIUX />
        <Process />
        <Skills />
        <About />
        <Contact />
      </main>
    </>
  );
}
