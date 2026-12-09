import type { Metadata, Viewport } from "next";
import "./home.css";
import Hero from "@/components/v2/Hero";
import PartsBin from "@/components/v2/Parts";
import About from "@/components/v2/About";
import Skills from "@/components/v2/Skills";
import Work from "@/components/v2/Work";
import Outside from "@/components/v2/Outside";
import Contact from "@/components/v2/Contact";
import FloatingNav from "@/components/v2/FloatingNav";

export const metadata: Metadata = {
  title: "Aydin Khan · Mechatronics & Automation",
  description:
    "Aydin Khan, a Mechatronics & Automation student at VIT Chennai, building robots, web apps and things that move.",
};

export const viewport: Viewport = { themeColor: "#1c3f31" };

export default function Home() {
  return (
    <div className="v2">
      <FloatingNav />
      <main>
        <Hero />
        <PartsBin />
        <About />
        <Skills />
        <Work />
        <Outside />
        <Contact />
      </main>
    </div>
  );
}
