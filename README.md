# AFTERHOURS — Experimental Electronic Music Festival (`VOL. IX // 72H TRANSMISSION`)

> **Storyline:** *"Enter a different frequency."*  
> Brutalist industrial warehouse sound & signal festival experience combining kinetic typography, WebGL cymatic shaders, optional browser Web Audio synthesis, live generative posters, and digital pass issuance.

## Key Experiences

- **WebGL Cymatic Resonator & Live Web Audio Engine (`OpeningFrequencySection`, `SonicMonolithScene`, `useSignalSynth`):** GLSL frequency displacement shader with gyroscope steel baffles, harmonic core deconstruction, four frequency modes (`42 HZ SUB`, `132 BPM PULSE`, `432 HZ MODULAR`, `960 HZ GRANULAR`), optional browser Web Audio drone, and `2D Signal Scope` canvas fallback (`SonicScopeFallback`).
- **Roster, Sound Chambers & 72H Timetable (`LineupShowcaseSection`, `TimetableSection`, `/lineup`):** Interactive artist index paired with rendered stage plates (`/images/stage-*.jpg`), multi-day `FRI`/`SAT`/`SUN` timetable switching, and a synchronized `My Running Order` planner (`FestivalContext`).
- **Animated Poster Engine (`/posters`) & Barcode Passes (`/tickets`) + Bold Transitions (`RouteTransitionVeil`):** Real-time HTML5 Canvas Swiss-brutalist silkscreen poster generator with PNG export, tiered pass checkout with scannable SVG barcode credentials (`AH-IX-...`), and kinetic shutter transitions.

## Tech Stack

- Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS
- Three.js · React Three Fiber · GLSL Shaders · Web Audio API · HTML5 Canvas
- GSAP · Motion · Lenis Smooth Scroll · Lucide Icons

## Local Development

```bash
npm install
npm run dev
# Opens http://localhost:3000
```

*Portfolio concept project — festival dates, artist rosters, and stage specifications are original conceptual works.*
