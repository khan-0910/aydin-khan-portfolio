import Navigation from "@/components/system/Navigation";
import Provider from "@/components/system/Provider";
import Hero from "@/components/hero/Hero";
import About from "@/components/about/About";
import Skills from "@/components/skills/Skills";
import ProjectShowcase from "@/components/projects/ProjectShowcase";
import Activities from "@/components/activities/Activities";
import Contact from "@/components/contact/Contact";
import ScrollVelocity from "@/components/bits/ScrollVelocity";
import ScrollRobot from "@/components/system/ScrollRobot";
import ClickSpark from "@/components/bits/ClickSpark";
import type { Metadata } from "next";

// the previous homepage, kept with its Day / Lights off / Notebook looks
export const metadata: Metadata = { robots: { index: false, follow: true } };

export default function Classic() {
  return (
    <ClickSpark sparkColor={["#ff5d8f", "#6d4aff", "#5fe0c0", "#ffd36e"]} shape="star" sparkCount={10} sparkSize={10} sparkRadius={34}>
    <Provider>
      <Navigation />
      <ScrollRobot />
      <main className="theme-mat">
        <Hero />
        <About />
        <Skills />
        {/* decorative marquee; speeds up with scroll */}
        <div aria-hidden className="overflow-hidden py-10">
          <ScrollVelocity
            texts={["Python  SolidWorks  ESP32  Arduino  Unity", "football  reading  tinkering  side projects"]}
            velocity={40}
            fadeEdges
            outlineAlternate
            color="var(--color-navy)"
            separator={<span style={{ color: "#ff5d8f" }}>✦</span>}
            gap={28}
            fontSize="clamp(2rem, 6vw, 4.5rem)"
            scrollerStyle={{ fontFamily: "var(--font-display)" }}
          />
        </div>
        <ProjectShowcase />
        <Activities />
        <Contact />
      </main>
    </Provider>
    </ClickSpark>
  );
}
