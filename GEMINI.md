# Project Context — Portofolio Hasboy (`hataku.my.id`)

Ultra-compact reference so you don't need to re-read files unnecessarily. Read only the specific target file before editing.

## Stack & Commands
- **Framework**: React 19 + Vite 7 (`npm run dev`, `npm run build`, `npm run preview`)
- **Styling**: Tailwind CSS v3 (`tailwind.config.js`, `darkMode: 'class'`), active entry CSS is `src/index.css` (do NOT confuse with unused shadcn template `src/App.css`).
- **Fonts**: `Outfit` (`font-display`) & `Poppins` (`font-sans`, default body) via Google Fonts in `index.html`.
- **Icons & Motion**: `lucide-react`, `framer-motion` (alias `motion as Motion` for ESLint JSX rule), `lenis` (smooth scroll).
- **Theme**: `src/context/ThemeContext.jsx` — `useTheme()` returns `{ dark, setDark }`, defaults to `dark = true`, persists in `localStorage['hb-theme']`, toggles `.dark` on `<html>`.

## Design Tokens & Visual Language
- **Hero-Inspired Editorial System**: 50px architectural grid background, subtle giant background watermarks (`ENGINEER`, `PERJALANAN`, `SERTIFIKAT`, `PROYEK`, `KONTAK`), section eyebrow pills (`01 // ...` to `05 // ...`), uppercase black + italic blue headlines, and ambient radial blue glows.
- **Brand / Palette**: Light bg `bg-white` / `bg-slate-50`; Dark bg `#0B1220` (`ink`) / `#0E1628`; Primary accent `#2563EB` (`blue-600`, dark text `blue-400`); Config also defines `ink: '#0B1220'`, `ice: '#EAF3FC'`, `accent: '#06B6D4'`.
- **Layout width**: `max-w-[1400px] mx-auto px-6 lg:px-12`.
- **Scroll reveal**: `.hb-fade` + `.hb-visible` in `src/index.css` driven by `IntersectionObserver` per section/card.
- **Language**: Indonesian across all sections (`Navbar`, `About`, `Experience`, `Education`, `Portfolio`, `Contact`, `Footer`, `ImageLightbox`, `index.html`), except `Hero.jsx` kept intentionally unchanged in English and `Privacy.jsx` (EN + ID summary for HatakuBot OAuth).

## Routing & Active Architecture (`src/App.jsx`)
- **Path routing** (no react-router): `/privacy`, `/privacy/`, `/privacy.html` renders `src/Components/Privacy/Privacy.jsx`. Static mirrors also exist at `public/privacy.html` and `public/privacy/index.html` (update all 3 if editing HatakuBot Privacy Policy).
- **Peel-off Hero + Sticky About**:
  - `Hero` (`z-20`) sits in normal flow (`heroRef` measures height).
  - Behind it, an `absolute z-10` peel track adds `heroHeight` spacer + `20vh` `animationRef` (`useScroll` -> `scrollYProgress`) + sticky `About` (`id="about-bg"`).
  - An invisible (`opacity-0`) `About` (`id="about"`) provides real document height (`mt-8` + `20vh` spacer) before `z-30` sections.
- **SmoothScroll (`src/Components/SmoothScroll/SmoothScroll.jsx`)**: Lenis RAF loop + patches `Element.prototype.scrollIntoView` (`offset: -72, duration: 1.2` when `behavior === 'smooth'`), skipped if `prefers-reduced-motion: reduce`.

## Active File Map & Data Locations
- `index.html`: SEO/OG meta (`https://hataku.my.id/`), Google Fonts, `/logo.svg`.
- `src/main.jsx`: Wraps `<App />` in `<ThemeProvider>`.
- `src/Components/Navbar/Navbar.jsx`: Fixed header, top scroll progress bar, brand `"Hataku"`, `NAV_LINKS` (`#home`, `#about`, `#experience`, `#education`, `#portfolio`, `#contact`), theme toggle, mobile drawer.
- `src/Components/Hero/Hero.jsx`: `#home`, `"I'M HASBI"` / `"JUNIOR WEB DEVELOPER"`, `src/assets/Profil.png`, Follow Me icons, `"Let's Discuss"` -> `#contact` (kept intentionally unchanged).
- `src/Components/About/About.jsx`: Scroll-linked split animation (`useTransform` horizontal on `>=768px`, vertical on mobile), `HIGHLIGHTS` strip, `SKILL_GROUPS` (`Web & Backend`, `AI, Robotics & Infra`), `src/assets/Profil2.jpg`, `"Purwokerto, ID"` & `"Full-Stack & Robotics"` floating badges. Keep height compact so sticky `overflow-hidden` layer does not clip.
- `src/Components/ImageLightbox/ImageLightbox.jsx`: Reusable Framer Motion modal (`items`, `index`, `onClose`, `onChangeIndex`) with keyboard Esc/Left/Right navigation, verified vs preview badge, and external verify link.
- `src/Components/Experience/Experience.jsx`: `#experience`, `EXPERIENCES` (6 clickable items opening `ImageLightbox`: LKS `lks-2026.jpg`, JHIC/Unika `jhic-activity-2026.jpg` + `jhic-2026.jpg` + `unika-webdev-2026.jpg`, OPSI `opsi-2026.jpg` + `MELON.png`, Pasukan Tunas Muda `tunas-muda-2025.jpg`, Dewan Ambalan `dewan-ambalan-activity.jpg` + `ORGANIZATION.png`, Basketball Juara 3 Dandim Cup 2026 `dandim-cup-2026.jpg`) + `EXP_FILTERS` + sticky interactive spotlight cards & quick visual switcher.
- `src/Components/Education/Education.jsx`: `#education`, `EDUCATIONS` (SMK Telkom Purwokerto Expected 2027, SMP N 4 Purwokerto) + `CERTIFICATIONS` 8-card thumbnail grid opening `ImageLightbox` (5 real certs: `Ai.png`, `dicoding-sql.jpg`, `lks-2026.jpg`, `jhic-2026.jpg`, `unika-webdev-2026.jpg`; 3 pending previews using `cert-placeholder.jpg`).
- `src/Components/Portfolio/Portfolio.jsx`: `#portfolio`, `PROJECTS` (25 projects covering `StematelNextGen` [`stematelnextgen.vercel.app`], `HydroVision AI` [`melonhydro.my.id`], `TakuFlow` [`takuflow.my.id`], `LifeQuest` [`lifequest.web.id`], `BatikLab`, `STELAGENT`, `HatakuBot`, `AbsensiYolo`, `TakuBooth`, `TokoPrompt`, `TakuTei Resto`, `Noffice`, `Nusatopia`, `Arcane Caster`, `HandFrame AI`, `TKA Voice Tutor`, `TakuDo`, `TamiVer`, `LogPulse`, `IoT Enclosure Generator`, `WebPorto3D`, `POS Kasir UKK`, `AURA Soundbox`, `ESP32 Line Follower`, `hataku.my.id`) with search bar, dynamic filter counts (`all`, `web`, `ai`, `iot`, `game`), and full-screen `ImageLightbox` previews using `src/assets/projects/*`.
- `src/Components/Contact/Contact.jsx`: `#contact`, `CONTACT_INFO` (`mhasbi.takumi@gmail.com` + copy-to-clipboard button, `+62 896-1830-5931`, `Purwokerto, Central Java, Indonesia`) & `SOCIALS` (LinkedIn `muhammad-hasbi-takumi`, GitHub `Hasboy15S`, Instagram `hasbiboys8`).
- `src/Components/Footer/Footer.jsx`: `"HASBOY"` brand, 6 nav buttons, IN/GH/IG links, `/privacy` link.
- `src/Components/BackToTop/BackToTop.jsx`: Floating button shown at `window.scrollY > 500`.

## Assets Map (`src/assets/`)
- Extracted certificates (`src/assets/certificates/`): `jhic-2026.jpg`, `dicoding-sql.jpg`, `lks-2026.jpg`, `unika-webdev-2026.jpg`, plus `src/assets/Ai.png` (Azure AI-900).
- Activity photos & composites (`src/assets/activities/`): `jhic-activity-2026.jpg`, `opsi-2026.jpg`, `dewan-ambalan-activity.jpg`, `tunas-muda-2025.jpg`, `dandim-cup-2026.jpg` (Juara 3 Dandim Cup 2026 basketball composite).
- Placeholders (`src/assets/placeholders/`): `cert-placeholder.jpg` (used for 3 pending certs), `basketball-activity.jpg` (unused fallback).
- Project previews (`src/assets/projects/`): 25 16:10/16:9 UI screenshots & renders (`stematelnextgen.png`, `melonhydro.png`, `takuflow.jpg`, `lifequest.png`, `batiklab.png`, `stelagent.png`, `hatakubot.png`, `absensi-web.png`, `takubooth.png`, `tokoprompt.png`, `takutei.png`, `noffice.png`, `nusatopia.png`, `arcane-caster.png`, `handframe-ai.png`, `voice-tutor.png`, `takudo.png`, `tamiver.png`, `logpulse.png`, `3d-iot-enclosure.png`, `webporto3d.png`, `pos-kasir.png`, `aura-soundbox.png`, `line-follower.png`, `hataku.png`).
- Photos & Live UI used: `Profil.png`, `Profil2.jpg`, `ORGANIZATION.png`, `MELON.png` (OPSI slide 2).
- Unused project/skill images still in `src/assets/`: `Astrix.png`, `HASBOYTECH.png`, `PERPUS.png`, `TAKUZ.png`, `Tictac.png`, `WEBAI.png`, `WEDDING.png`, `ngopi.png`, tech icons.

## Dormant / Unused Files (Not Imported in `App.jsx`)
- Components: `LoadingScreen.jsx`, `SectionDots.jsx`, `GhostCursor.jsx`, `TargetCursor.jsx`, `Particles.jsx`, `Components/Effect/*`, `Components/ReactBits/*`, `src/lib/utils.ts`.
- `package.json` also has unused libs from earlier iterations (`gsap`, `@gsap/react`, `@react-spring/web`, `ogl`, `three`, `motion`, `@emailjs/browser`, `react-scroll`, `react-anchor-link-smooth-scroll`).

## Known Quirks / Gotchas
1. `App.jsx` returns `<Privacy />` *before* `useRef`/`useScroll`/`useEffect` hooks — keep route check or refactor hooks if adding shared state/hooks to `App`.
2. `Hero.jsx` Follow Me GitHub URL is `https://github.com/Hasboy` (other sections use `https://github.com/Hasboy15S`) and LinkedIn/Twitter/IG are `#` — user requested keeping Hero untouched unless explicitly asked.
3. `Privacy.jsx` / `public/privacy.html` / `public/privacy/index.html` retain `muhammadhasbi.t@gmail.com` for HatakuBot OAuth verification — do not change unless asked.
4. `index.html` references `/og-image.png`, which is not currently in `public/`.
