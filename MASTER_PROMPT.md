# Master prompt: Aydin Khan portfolio

Paste everything below the line into an AI coding tool to rebuild, extend or restyle the site. Change the bracketed parts first.

---

You are building a one-page personal portfolio for **Aydin Khan**, a first-year B.Tech Mechatronics & Automation student at VIT Chennai (class of '29). The site should feel like a student's sticker-covered engineering notebook: hand-made, playful and confident. It must never look like a template or like an AI wrote it.

## 1. Stack and hosting

- Next.js 15 (App Router) with React 19 and TypeScript, built as a **static export** for GitHub Pages under the base path `/aydin-khan-portfolio`. Production builds set `IS_PAGES_BUILD=1`, which switches on `output: "export"`, the base path and unoptimized images.
- Tailwind CSS 4, with design tokens in `@theme` inside `src/app/globals.css`.
- Motion via `motion/react` (Framer Motion). Smooth scrolling via Lenis.
- React Bits components, copied into `src/components/bits`: `BlurText`, `ClickSpark` (star sparks in pink, violet, mint and butter on every click) and `ScrollVelocity` (a marquee that speeds up as you scroll).
- Fonts from `next/font/google`:
  - Bricolage Grotesque for display headings
  - Inter for body text
  - Caveat for handwritten notes
  - JetBrains Mono for small technical labels
- Deploys run from `.github/workflows/deploy-pages.yml` on every push to `main`.

## 2. Design system: "candy plum" stickers

**Colors**, as CSS variables:

| Role | Variable | Value |
|---|---|---|
| Ink (outlines, text on light surfaces) | | `#1a1225` |
| Plum | `navy` | `#2b2140` |
| Deep plum | `navy-2` / `panel` | `#2a1d40` |
| Lilac page | `graphite` | `#ebe5ff` |
| Cream | `paper` | `#fbf3e8` |
| Hot pink, the main accent | `amber` | `#ff5d8f` |
| Violet | `cobalt` | `#6d4aff` |
| Mint | `cyan` / `green` | `#5fe0c0` |
| Coral | `coral` | `#ff9a6b` |
| Butter | | `#ffd36e` |
| Pastel sticker fills | | `#ffd2e3`, `#dccfff`, `#d0f4e6`, `#ffe2cc`, `#fff1b8` |

**Theme scopes.** Classes on each section redefine the same variables, so every component stays theme-agnostic:

| Class | Surface | Used on |
|---|---|---|
| `.theme-light` | Lilac with soft color blobs | Hero |
| `.theme-mat` | Flat lilac | About, Skills |
| `.theme-pale` | Butter yellow | Projects |
| `.bg-mint` | Mint | Activities |
| `.theme-dark` | Plum night with cream text | Contact, plus project diagram panels |

On every light scope, `paper` becomes ink, so text tokens always contrast with their surface.

**Signature details:**
- **`.pop` sticker:** a 2px ink border with a hard `4px 4px 0` ink shadow. `.pop-hover` lifts it by -2px and grows the shadow to 7px.
- **`.marker`:** a highlighter swipe behind the last word of every big heading.
- **Section labels:** handwritten in Caveat, violet and tilted -3°, ending with "↴" (e.g. "About me ↴").
- **Chips and pills:** fully rounded `.pop` stickers, each tilted 1–2° in alternating directions. Text on pastel fills is always pinned to `#1a1225`, never a theme token.
- **Radius:** `rounded-2xl` for cards, `rounded-3xl` for big panels.
- **Easing:** everything uses `cubic-bezier(0.16, 1, 0.3, 1)`. Springs run at stiffness 180–320, damping 14–24.

**Never use:** gradient text, glassy glow blobs as decoration, emoji labels, "New ✨" badges, uppercase tracked eyebrow text on headings, or generic stock icons.

## 3. Page skeleton (in order)

```
<Navigation />        fixed floating pill (desktop) / top bar + full-screen sheet (mobile)
<ScrollRobot />       optional build-a-robot widget (wide screens only)
<main class="theme-mat">
  Hero        #home
  About       #about
  Skills      #skills
  marquee     decorative ScrollVelocity strip (aria-hidden)
  Projects    #projects
  Activities  #activities
  Contact     #contact   (footer lives inside it)
</main>
```

Content sits in `max-w-7xl` with `px-6 sm:px-10` (the Hero uses `max-w-6xl`). Sections use `py-20 sm:py-24`. Every section heading uses the shared `SectionHeading` component: the Caveat label, then a huge Bricolage `h2` (`text-5xl → lg:text-7xl`, extra-bold, tight tracking) whose words rise from a clip mask one by one, with the last word wearing `.marker`.

### Navigation
- **Desktop:** a pill fixed at the top center in dark plum (`#1d1430` at 70–88% opacity with backdrop blur). It starts with a pulsing pink dot, then text buttons for Home, About, Skills, Projects, Activities and Contact that smooth-scroll to their sections. Hover fills a button pink. A divider follows, then the **style switch**. The pill drops in with a spring after 0.3s.
- **Mobile:** an "Aydin." logo pill on the left, a compact style switch and a hamburger button. The menu opens a full-screen plum sheet with huge stacked links that slide in one after another.

### Hero (`#home`, `.theme-light`)
- **Layout:** two columns (`1.4fr / 1fr`), at least 92svh tall.
- **Left column, top to bottom:**
  - Caveat line "hey there, I'm", tilted.
  - A giant name, "Aydin" / "Khan.", each word springing up from a clip mask. "Khan." gets the marker.
  - Three tilted sticker chips: "Mechatronics & Automation", "VIT Chennai", "class of '29".
  - A `BlurText` line: "I like taking ideas apart and building them back into things that move, blink and (usually) work."
  - Two magnetic buttons: **See my projects** (pink, primary) and **Download CV** (ghost, links to `/cv.pdf`).
- **Right column:** `DeskDoodle`, a taped butter-yellow sticky note holding an SVG Arduino wired to a blinking LED, an ultrasonic sensor and a sweeping servo. Signal dots run along the wires. The caption reads "the AR tutor's parts bin, in doodle form".
- **Scroll behavior:** the hero text drifts up and fades as you scroll. A Caveat "scroll" cue with a pulsing line sits at the bottom center.

### About (`#about`)
- **Heading:** "About me" / "Curious about how things work."
- **Content column:** centered, `max-w-3xl`.
  - Intro: "I like taking ideas **apart**, understanding how they **work**, and building them into something **real**." The word "real" is pink.
  - A short paragraph on working across mechanical design, electronics and software, where the interest is the intersections.
  - **Trait chips:** pastel stickers that pop in with a spring and wobble on hover. Each has a label and a small note: Computers, Tinkering, Side projects, Reading, Football.
  - **Education:** two `.pop` cards, VIT Chennai (B.Tech, CGPA, expected 2029) and National Public School Chennai (grades, SAT).
  - **Languages:** a dashed strip listing English, Hindi, French, Tamil and Korean, each with its level.

### Skills (`#skills`)
- **Heading:** "Skills" / "What I work with."
- **Tool cards:** three `.pop` cards for Python (Intermediate), SolidWorks (Basic) and Java (Basic). Each has a small mono domain label, the tool name, and an **18-segment diagnostic gauge** filled honestly (Basic is about 7, Intermediate about 12). Every fourth segment is pink and the rest are violet. On hover a "multimeter probe" ripple runs left to right through the filled cells.
- **Currently learning:** a dashed strip with a pulsing dot listing JavaScript, Unity / AR Foundation and Korean.

### Marquee
A decorative `ScrollVelocity` strip with two rows: "Python SolidWorks ESP32 Arduino Unity" and "football reading tinkering side projects". It uses alternating outline text with pink ✦ separators and faded edges, and runs faster with scroll velocity.

### Projects (`#projects`, `.theme-pale`)
- **Heading:** "Projects" / "Things I've built (and am building)."
- **Featured card, APTA Empowers:** the only live project.
  - **Left side:**
    - A "Live now" mint pill with a pinging dot, and the line "My biggest project, and the only one real people use right now".
    - A giant title, with "Empowers" in pink.
    - The tagline and description.
    - Buttons: **Open the live site ↗** (https://apta-funding.vercel.app/) and **Code on GitHub ↗**.
    - Four pastel fact tiles that tilt into place:
      - 2 languages, English and தமிழ்
      - 3 roles: student, staff, admin
      - 5 steps from application to funding
      - 8 form sections, matching the paper form
  - **Right side:** a plum panel holding a schematic SVG diagram of the platform.
  - **Bottom:** a collapsible **"The full story"** that opens a three-column Why / What / How.
- **"My other projects · N of them · use ← → to flip through":** below the featured card, one `.pop` panel that works as a carousel.
  - **Header:** "Project X of N", the year, a status chip and previous/next arrow buttons. The chip is solid mint for Built or Live, pulsing pink for In progress and pulsing coral for Starting soon.
  - **Body:** two columns. The left is a plum `theme-dark` panel with that project's schematic SVG diagram. The right has the name, the one-line tagline, link pills, an optional **progress bar plus checklist** (for in-progress projects, driven by milestones), and a collapsible **"The full story"** with Why I made it / What I built / How it works.
  - **Footer:** a numbered tab row (01, 02, …) joined by thin lines. The active tab has a sliding fill that moves with `layoutId`.
  - **Navigation:** arrow keys flip projects when the panel is focused. A new project slides in from the direction of travel.
- **Project order:**
  1. Pitchside (Premier League predictions, player comparisons and transfer values)
  2. Holofoil (Pokémon card shop, links to the live shop)
  3. SmartStock (inventory with an uneditable history)
  4. LifeOS (weekly planner, habits and a focus blocker)
  5. Ledger (student money tracker that hides your balance)
  6. BrickVault (comic-style LEGO tracker)
  7. Tideline (ship tracking, in progress, 3 of 9 steps)
  8. AR Arduino Tutor (point your camera at an Arduino, in progress)
  9. Automatic Medical Box (first-year project)
  10. EXOVET (an AI that classifies NASA TESS planet signals)
- **Diagrams:** every project diagram is built from one shared schematic kit (`visuals/schematic.tsx`: Frame, Block, Bus, Pipeline, on a 600×400 viewBox) with a "FIG.0X" label, so they all look like one engineering notebook.

### Activities (`#activities`, `.bg-mint`)
- **Heading:** "Outside class" / "Off the bench, on the pitch."
- **Timeline:** a vertical spine that draws itself with scroll, in a pink → violet → mint gradient. Each entry slides in from the left and shows a year, a title, the organization, one detail line and a small mono tag (LEADERSHIP, PROGRAM, SPORT or DEBATE). Hovering an entry turns its node and title pink.
- **Entries:**
  - Futsal event manager
  - TiE Entrepreneur Program at IIT Madras Research Park
  - Tamil Nadu Clusters (vice captain, ranked 8 of 160 schools)
  - SANMUN verbal mention
  - Chairman's Cup Bangalore (3rd place)

### Contact (`#contact`, `.theme-dark`)
- **Background:** a faint blueprint grid with a protractor-like arc sketch at the bottom.
- **Heading:** the Caveat label "Contact ↴", then a giant "Let's **build** something." with "build" in pink.
- **Subline:** "Got a project, an internship or just a question? My inbox is open."
- **Channel cards:** two `.pop` cards, EMAIL ([your email]) and PHONE ([your phone]). Each has an arrow that slides on hover.
- **Button:** a magnetic **Say hi →** button.
- **Footer:** © year Aydin Khan, plus Privacy and Terms links. Both pages exist at `/privacy` and `/terms`.

## 4. Sticky-note doodles

Taped sticky notes sit in section margins. Each is a 210px `.pop` card with a pastel paper color, a strip of tape, a slight tilt that straightens on hover, a flat SVG drawing with ink outlines, and a Caveat caption:

| Doodle | Section | Caption |
|---|---|---|
| Mechanical: meshing gears and a wrench | About | "gears I keep drawing in lecture margins ⚙" |
| Electrical: battery, resistor and a glowing bulb, with a dot running the loop | Skills | "a circuit that worked first try (rare)" |
| Football: a ball bouncing in front of a goal | Activities | "the other thing I'm always analysing" |
| Code: a laptop with a blinking cursor | Contact | "where most of these projects live" |

Rules:
- Every doodle goes inside `<DoodleSlot>`, which only shows at `xl` and up.
- Each doodle **measures itself against the page and hides if it would cover any text, button, image or card**. It re-checks on resize and whenever it scrolls into view. A doodle must never block content.
- All doodle motion is CSS or SMIL only and stops under `prefers-reduced-motion`.

## 5. Style modes (one switch, three looks)

`html[data-style]` is set to `day`, `night` or `notebook`. A three-way rocker in the nav (sun, moon and pencil icons, with a sliding knob) switches between them. The choice is saved in `localStorage` under `ak-style`. A tiny inline script in `<head>` applies it before first paint, so the page never flashes. Switching plays a circular View Transition reveal that grows from the switch.

- **Day:** the default candy-plum pastel look described above.
- **Lights off:** dark plum surfaces, neon pink and mint accents, twinkling stars over the hero, and doodles that glow like they're under a desk lamp.
- **Notebook:** the whole site becomes an engineering notebook in a cream, blue-ink and red-pen palette.
  - **Paper:** graph paper with a red margin line and binder holes down every page. Each section sits like its own sheet and tilts in as it scrolls into view, like a turning page (scroll-driven `animation-timeline: view()`).
  - **Writing:** headings in Caveat handwriting, section labels in red pen, and a wavy red-pen underline under the last word of each heading.
  - **Projects:** every project diagram becomes a taped polaroid: a white frame, a slight tilt that straightens on hover, a blue-ink "photo" and a handwritten caption.
  - **Nav:** a paper tab with handwritten links that get a red squiggle on hover.
  - **Contact:** turns into the notebook's blue back cover.
- **Finding the switch:** first-time visitors see a small sticky note under the switch ("↑ psst, try Lights off or Notebook"). It disappears once they use the switch.

## 6. Build-a-robot (optional)

A small sticky-note robot assembles itself as you scroll. The current section is whichever one's top has crossed 45% of the viewport height:

| Section | Stage |
|---|---|
| Home | An empty parts bin |
| About | Base with spinning gears |
| Skills | Arm, a wire carrying a signal dot, and a blinking LED |
| Projects | The head screen boots up with a smile and its antenna lights |
| Activities | It kicks a ball |
| Contact | It waves |

The robot also shows progress dots and a Caveat caption. At 1560px and wider it sits in the empty left margin all the time. Between 1024px and 1560px it tucks into a slim tab on the left edge, showing a tiny robot face and the progress dots; clicking the tab slides the robot out, and clicking again or pressing Esc puts it away. It must never overlap content on its own.

## 7. One settings file

`src/lib/siteConfig.ts` controls the extras:

```ts
export const SITE = {
  defaultStyle: "day",                  // look for first-time visitors
  styles: ["day", "night", "notebook"], // which looks the switch offers
  showStyleSwitch: true,                // false = everyone gets defaultStyle
  robot: true,                          // build-a-robot on/off
  doodles: true,                        // sticky-note doodles on/off
};
```

## 8. Writing rules (important)

- Everything is written in **first person, in a student's own voice**: plain, specific, a bit funny, never corporate. Write "I built…" and "I wanted…", never "This project leverages…".
- Every project write-up has **only three parts**: *Why I made it*, *What I built*, *How it works*. Each part is one to three short sentences.
- **Do not include:**
  - tech or language lists
  - "where it's at" or status essays
  - notes about fake versus real data
  - test counts
  - any other meta commentary a reader doesn't need
- Taglines are one plain sentence that says what the thing is and who it's for.

## 9. Quality bar

- **Motion:** every animation respects `prefers-reduced-motion`, falling back to opacity only. Entrance animations run once.
- **Accessibility:** WCAG AA contrast on every surface. All decoration is `aria-hidden`. Every collapsible uses `aria-expanded` and `aria-controls`. The project carousel is keyboard operable. Visible focus states.
- **Mobile:** no horizontal scroll at 375px. Doodles and the robot are desktop-only. Tap targets are at least 40px.
- **Performance:** only the active project's diagram is mounted, and doodle motion is CSS rather than JavaScript.
