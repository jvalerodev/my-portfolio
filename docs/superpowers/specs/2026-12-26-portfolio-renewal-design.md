# Portfolio Renewal Design Specification — Jesús Valero (`jvalero.dev`)

**Date:** 2026-12-26  
**Author:** Antigravity (approved interactively with Jesús Valero)  
**Approved Visual Reference:** `Tactile Folder` harmonized with Studio Ghibli waist-up portrait (`ghibli_waist_up_portrait_1798308279875.jpg`) and `Bricolage Grotesque` + `Plus Jakarta Sans` + `JetBrains Mono`.

---

## 1. Intent & Why

Renew `my-portfolio` from a dated dark-only, scroll-snapping single-page template into a fast, modern, 100% responsive, minimalist-yet-memorable **Software Engineer** portfolio. The new site centers Jesús Valero's Studio Ghibli-style waist-up portrait inside a warm, tactile archival folder metaphor that communicates both human warmth and senior engineering craft (Full-Stack Web, AI Agents, Automations & Integrations, Architecture/Quality/DevEx), while modernizing the entire toolchain (`bun`, `oxlint` + `oxfmt`, exact latest package versions, and colocated `tests/`).

---

## 2. Goals, Non-Goals & Anti-Goals

### Goals

- **Visual craft & distinctiveness:** Minimalist, warm, eye-catching **Tactile Folder** layout where the Studio Ghibli waist-up portrait integrates seamlessly as the hero centerpiece.
- **Software Engineer positioning:** Present Jesús Valero as a **Software Engineer** covering Full-Stack Web Engineering, AI Agents & Intelligent Workflows, Automations & Integrations, and Quality/Performance/DevEx (replacing outdated legacy clone projects and basic HTML/CSS service cards).
- **Light & Dark mode:** First-class Light (warm archival cream) and Dark (deep espresso charcoal) themes respecting system preference (`color-scheme: light dark`), zero FOUC on load via inline `<script>` updating `<meta name="color-scheme">`, and manual two-state toggle synced via `localStorage` (`color-scheme`) and cross-tab `storage` events.
- **Bilingual ES / EN (Builder Call — Confirmed Default):**
  - Canonical SSR/prerendered default language is **English (`en`)** (`<html lang="en">`, SEO & OpenGraph metadata in English, preserving existing `jvalero.dev` search indexing and static prerendering speed).
  - On client mount, `LocaleProvider` reads `localStorage.getItem('portfolio-locale')`; if unset, it detects `navigator.language.toLowerCase().startsWith('es') ? 'es' : 'en'`, updates `document.documentElement.lang`, and persists explicit user toggles to `localStorage`. Static prerendering of `app/page.tsx` is preserved (no per-request server dynamic rendering).
- **100% Responsive & Accessible:** Natural scrolling (removing `html { overflow: hidden }` and `snap-mandatory`), single-row horizontally scrollable folder tabs on narrow phones, semantic landmarks, WCAG AA/AAA contrast, keyboard-accessible tabs (`ArrowLeft`, `ArrowRight`, `Home`, `End`, `role="tablist"`/`tab`/`tabpanel`), accessible 4-field contact form (`min-height: 48px` inputs, `>= 16px` font size, visible `<label>`s, `aria-invalid`, `aria-describedby`, `role="status"`), and `prefers-reduced-motion` compliance.
- **Zero repeated information:** Every personal fact appears **strictly once**:
  - Tab 1 (`Portada` / `Cover`): Name (`Jesús Valero`), role (`Software Engineer`), live availability indicator (strictly ONLY here), `<h1>` positioning headline, concise summary, CTAs, and Studio Ghibli waist-up portrait.
  - Tab 2 (`Qué hago` / `What I Do`): 4 engineering specialties + single consolidated Core Toolbox strip.
  - Tab 3 (`Sobre mí` / `About`): `5+ years` experience highlight (computed from start year `2021`, strictly ONLY here), 3-step workflow, editorial bio, 3 principles, and current focus tags.
  - Tab 4 (`Contacto` / `Contact`): Direct email (`jvalerodev@gmail.com` with 1-click Copy), location (`Venezuela · Remoto (UTC-4)` / `Venezuela · Remote (UTC-4)` — **never "Mérida"**), typical reply time, **only GitHub and LinkedIn** social cards (**no Instagram, no Facebook, no phone number, no exact age, no duplicate availability badge**), and the 4-field contact form (`name`, `email`, `subject`, `msg`).
- **Modernized toolchain & exact versions:**
  - Replace `pnpm` with `bun` (`bun.lock`, `bunx` in Husky v9 and `lint-staged`, remove `pnpm-lock.yaml`).
  - Remove ESLint and Prettier completely (`eslint`, `eslint-config-next`, `eslint-config-prettier`, `@typescript-eslint/*`, `prettier`, `eslint.config.mjs`, `.prettierrc.json`) and replace them with **`oxlint@1.99.0`** and **`oxfmt@0.84.0`**.
  - Pin **every** package in `dependencies` and `devDependencies` to its **exact** latest version (zero `^` or `~` ranges), resolving all breaking changes.
  - Remove obsolete dependencies/files: `axios`, `typewriter-effect`, `react-icons`, `compiler.styledComponents`, `styles/stars.css`, `context/visibility/*`, `hooks/useObserver.ts`, `hooks/useVisibility.ts`, legacy sections, and unused legacy images in `public/img/`.
- **Automated testing in per-directory `tests/` folders:** Vitest + React Testing Library + Happy DOM (all pinned to exact latest versions), placing every test file inside a `tests/` subfolder of its owning directory.

### Non-Goals

- No CMS, blog, or database persistence.
- No showcase of legacy clone projects (Airbnb, Netflix, Facebook, Messenger, etc.).
- No user authentication or admin dashboard.
- No heavy WebGL/3D canvas bundles that degrade LCP or battery life.

### Anti-Goals

- Never display `"Mérida"`, Instagram, Facebook, phone number, or birth age anywhere in UI or metadata.
- Never repeat email, location, availability status, social links, stack list, or `5+ years` across multiple tabs.
- Never trap vertical scrolling with `snap-mandatory` or fixed `h-screen overflow-y-auto`.
- Never inject unescaped user input into the email HTML or raw newlines into email headers in `/api/contact`.
- Never place test files outside a `tests/` folder inside their owning directory.

---

## 3. Approaches Considered

1. **Atelier Gallery** (_Mirelle_ — Framer Marketplace): Museum-mounted portrait with ~65% open whitespace, editorial serif list, and floating bottom dock. Calm and elegant, but less distinctive structurally on desktop.
2. **Swiss Monolith** (_Carme_, _Harry Atkins_, _Dries Bos_ — Framer/Godly): Pure B&W hairline architectural table and monogram header. Very sharp, but felt visually cold next to the warm hand-painted Studio Ghibli artwork.
3. **Tactile Folder (Selected)** (_Portfolder_ — Framer Marketplace, harmonized with Studio Ghibli archival warm tones): Physical archival paper dossier with clickable muted pastel tabs (`Portada`, `Qué hago`, `Sobre mí`, `Contacto`), warm cream/espresso charcoal palette derived from the portrait, `Bricolage Grotesque` display typography, asymmetric inner bento/editorial layouts, and an equal-height desktop Contact tab. Selected by the user as minimalist, distinctive, warm, and naturally cohesive with the Studio Ghibli portrait.

---

## 4. Visual Design System & Layout Specification

### 4.1 Typography (`next/font/google`)

- **Display / Headings / Tabs:** `Bricolage_Grotesque` (`subsets: ['latin']`, `weight: ['600', '700']`, `variable: '--font-display'`, `display: 'swap'`, letter-spacing `-0.025em`)
- **Body / UI:** `Plus_Jakarta_Sans` (`subsets: ['latin']`, `weight: ['400', '500', '600', '700']`, `variable: '--font-sans'`, `display: 'swap'`)
- **Monospace micro-labels / stack pills:** `JetBrains_Mono` (`subsets: ['latin']`, `weight: ['400', '500', '600']`, `variable: '--font-mono'`, `display: 'swap'`)

### 4.2 Semantic Color Tokens (`light-dark()` synced to `color-scheme`)

Root defaults to `color-scheme: light dark` and maps `<meta name="color-scheme">` overrides (`light` / `dark`) back to `:root` via `:has(> head > meta[name="color-scheme"][content="..."])`.

| Token               | Light Mode (Archival Warm) | Dark Mode (Espresso Charcoal) | Usage                                                  |
| :------------------ | :------------------------- | :---------------------------- | :----------------------------------------------------- |
| `--bg-outer`        | `#E3DDD1`                  | `#0E0D0B`                     | Page surround behind the folder                        |
| `--bg-paper`        | `#F8F4EC`                  | `#181715`                     | Main folder sheet surface + subtle dot grid            |
| `--bg-card`         | `#FDFBF7`                  | `#1F1D1A`                     | Neutral elevated inner cards                           |
| `--bg-warm`         | `#F5EBD9`                  | `#262017`                     | Warm parchment spotlight cards (AI Agents / `5+ yrs`)  |
| `--bg-sage`         | `#E7EDE2`                  | `#1B231C`                     | Soft botanical sage cards (Automations / Focus)        |
| `--bg-clay`         | `#F3E6DE`                  | `#251D19`                     | Soft terracotta clay card (Direct Email copy card)     |
| `--bg-input`        | `#FFFFFF`                  | `#141311`                     | Contact form input backgrounds                         |
| `--text-primary`    | `#1C1A17`                  | `#F3EDE2`                     | Primary copy & headings                                |
| `--text-muted`      | `#655E53`                  | `#A39B8F`                     | Secondary copy & micro-labels                          |
| `--accent`          | `#965B1C`                  | `#E5B874`                     | Warm honey/amber highlight (links, numerals, emphasis) |
| `--border-hairline` | `#DDD5C5`                  | `#2D2A25`                     | Structural dividers & card borders                     |
| `--btn-primary-bg`  | `#1F1D1A`                  | `#E5B874`                     | Primary action pill background                         |
| `--btn-primary-fg`  | `#F8F4EC`                  | `#181510`                     | Primary action pill text                               |
| `--status-green`    | `#15803D`                  | `#34D399`                     | Live availability dot & success feedback               |
| `--status-error`    | `#B91C1C`                  | `#F87171`                     | Inline form validation & error feedback                |

Folder tab colors:

- Tab 1 (`cover`): Light `#F8F4EC` / `#1C1A17` | Dark `#181715` / `#F3EDE2`
- Tab 2 (`craft`): Light `#EFE2CA` / `#4A3519` | Dark `#282218` / `#E8C996`
- Tab 3 (`about`): Light `#DFE5D8` / `#283827` | Dark `#1D241D` / `#C5D6C1`
- Tab 4 (`contact`): Light `#EEDCD1` / `#4A2B1D` | Dark `#2A1F1B` / `#E6C5B5`

### 4.3 Hero Asset

- Source: `/home/jesucristo/.gemini/antigravity/brain/a6b20e04-e4c7-46d9-95a2-4679e54979f8/ghibli_waist_up_portrait_1798308279875.jpg`
- Destination in repo: `public/img/jesus-valero-ghibli.jpg`
- Rendered with `next/image`: `priority`, `sizes="(max-width: 768px) 260px, 340px"`, `fill` inside an `aspect-[4/5]` rounded archival mat container with `object-cover object-top`.

### 4.4 Folder Architecture & Approved Verbatim Copy

A centered `max-w-4xl` (`~896px`–`960px`) Tactile Folder shell inside `min-h-dvh flex flex-col justify-center px-3 py-6 sm:px-6 sm:py-10`.

- **Top Tab Bar (`FolderTabs`):**
  - Left: `<div role="tablist" aria-label={...}>` with 4 `<button type="button" role="tab">` elements on a single non-wrapping horizontal row (`overflow-x-auto flex-nowrap`). Keyboard support: `ArrowLeft`, `ArrowRight`, `Home`, `End`. Syncs URL hash (`#cover`, `#craft`, `#about`, `#contact`). Selected tab merges with the folder body (`-mb-px z-10`) AND shows a crisp 2px top accent indicator border (non-color WCAG 1.4.1 indicator).
  - Right: Compact accessible `<button type="button">` controls for **ES / EN** and **Light / Dark** toggle.
- **Tab 1 — Cover (`#cover`):**
  - Desktop 12-col split (`col-span-7` text + `col-span-5` framed Ghibli portrait); Mobile stacks portrait neatly above (`max-w-[260px] mx-auto`).
  - Contains the ONLY availability indicator (`Software Engineer · Disponible` / `Software Engineer · Available`), `Jesús Valero`, the single page `<h1>`, positioning summary, and 2 CTA buttons navigating to `#craft` and `#contact`.
- **Tab 2 — What I Do (`#craft`):**
  - Header with title, subtitle, and `04` counter.
  - Asymmetric 12-col Bento (`col-span-7`, `col-span-5`, `col-span-5`, `col-span-7`; `1-col` on mobile) using neutral, warm parchment, sage, and neutral surfaces respectively, with crisp inline SVG icons (`layers`, `sparkles`, `workflow`, `shield`) and 2 deliverable chips per card.
  - Single consolidated Core Toolbox strip at the bottom: `TypeScript`, `Next.js`, `React`, `Node.js`, `Bun`, `Tailwind CSS`, `PostgreSQL`, `MongoDB`, `AI Agents / MCP`, `Vitest`, `Oxlint`.
- **Tab 3 — About (`#about`):**
  - Desktop 12-col split (`col-span-5` left + `col-span-7` right, `items-stretch`; `1-col` on mobile):
    - Left: Warm experience highlight card (`${years}+ años` / `${years}+ years` with `2021 — ${currentYear}` badge, strictly ONLY here) + vertical 3-step `Cómo trabajo` / `How I work` workflow card.
    - Right: Editorial headline + bio card, 3 icon-anchored principle rows inside a hairline-divided card (`compass`, `cpu`, `zap`), and a sage-tinted `Enfoque actual` / `Current focus` strip.
- **Tab 4 — Contact (`#contact`):**
  - Header with title and concise invite (**no duplicate availability badge**).
  - Equal-height Desktop 12-col split (`col-span-5` left + `col-span-7` right, `items-stretch`; `1-col` on mobile):
    - Left:
      1. Clay-tinted **Direct Email** card (`jvalerodev@gmail.com`) with 1-click Copy button + `aria-live="polite"` feedback.
      2. Hairline-divided details card: Location (`Venezuela · Remoto (UTC-4)` / `Venezuela · Remote (UTC-4)`) and Typical reply (`En menos de 24 horas` / `Within 24 hours`).
      3. **Social links (`grid-cols-2`)**: **GitHub** (`https://github.com/jvalerodev`, `@jvalerodev`) and **LinkedIn** (`https://www.linkedin.com/in/jesusvalerog`, `jesusvalerog`) ONLY.
    - Right: Full accessible 4-field `<form>` card (`name`, `email`, `subject`, `msg` + hidden honeypot `website`) with visible `<label>`s, `autocomplete` hints, `min-h-12`, `>= 16px` text, localized inline validation via `aria-invalid` + `aria-describedby`, loading submit state, and `role="status"` feedback banner.
- **Folder Footer:** Slim bottom bar (`JESÚS VALERO · SOFTWARE ENGINEER` and `© ${currentYear}`).

#### Approved Verbatim Copy Dictionary

**Spanish (`es`):**

- Tabs: `Portada`, `Qué hago`, `Sobre mí`, `Contacto`
- Cover:
  - Status: `Software Engineer · Disponible`
  - Headline line 1: `Diseño software, automatizaciones`
  - Headline line 2 (accent): `y agentes de IA que escalan.`
  - Subcopy: `Ingeniero de software enfocado en crear sistemas completos: aplicaciones web veloces, integraciones automatizadas y flujos inteligentes listos para producción.`
  - CTAs: `Ver especialidades`, `Conversemos`
- What I Do:
  - Title: `Qué construyo`
  - Subtitle: `Cuatro pilares de ingeniería moderna, del producto a la automatización.`
  - Counter: `04 áreas`
  - Stack label: `Stack habitual`
  - Cards:
    1. `01` · `Producto & Arquitectura` · `Desarrollo Web Full-Stack` · `Aplicaciones completas de extremo a extremo: interfaces 100% responsive y accesibles respaldadas por APIs rápidas, seguras y bases de datos bien diseñadas.` · Chips: `Apps en Next.js & React`, `APIs REST y modelado de datos`
    2. `02` · `IA Aplicada` · `Agentes de IA & Flujos Inteligentes` · `Diseño e integración de agentes autónomos, herramientas (MCP / function calling) y orquestación con LLMs para resolver tareas reales.` · Chips: `Agentes con herramientas`, `Orquestación multi-paso`
    3. `03` · `Eficiencia Operativa` · `Automatizaciones & Integraciones` · `Pipelines, webhooks, bots y sincronización entre servicios que eliminan cuellos de botella y tareas repetitivas.` · Chips: `Webhooks & conectores`, `Procesos en segundo plano`
    4. `04` · `Ingeniería Sostenible` · `Calidad, Rendimiento & DevEx` · `TypeScript estricto, pruebas automatizadas por módulo, optimización de Core Web Vitals y tooling moderno para equipos rápidos.` · Chips: `Testing + Oxlint/Oxfmt`, `SEO técnico y velocidad`
- About:
  - Title: `Sobre mí`, Eyebrow: `Dossier Personal`
  - Experience sub: `construyendo software en producción`
  - Workflow (`Cómo trabajo`):
    1. `01` `Entender el problema` — `Antes de escribir código, alineo el impacto real y la arquitectura más limpia.`
    2. `02` `Construir & automatizar` — `Iteraciones cortas, tipado estricto y cero fricción manual repetitiva.`
    3. `03` `Medir & evolucionar` — `Pruebas reales, rendimiento verificado y código fácil de mantener.`
  - Editorial headline: `Ingeniería con criterio de producto y obsesión por la claridad.`
  - Editorial body: `Más allá de implementar pantallas o endpoints, me enfoco en resolver el problema completo: desde experiencias web rápidas y agradables hasta automatizaciones y agentes de IA que multiplican la capacidad de un equipo.`
  - Principles:
    1. `Visión integral` — `Conecto experiencia de usuario, arquitectura backend y mantenimiento a largo plazo.`
    2. `Automatizar lo repetitivo` — `Si un proceso quita foco al equipo, diseño una herramienta o agente que lo resuelva.`
    3. `Velocidad con calidad` — `Entregas constantes respaldadas por pruebas, accesibilidad y buen gusto visual.`
  - Focus (`Enfoque actual`): `Sistemas Full-Stack`, `Agentes de IA`, `Automatización de Flujos`, `Web Performance`
- Contact:
  - Title: `Conversemos`
  - Subtitle: `¿Tienes un producto, automatización o reto técnico en mente? Escríbeme y coordinamos.`
  - Email label: `Correo directo` · Copy: `Copiar` / `¡Copiado!`
  - Info rows: `Ubicación`: `Venezuela · Remoto (UTC-4)` | `Respuesta habitual`: `En menos de 24 horas`
  - Socials title: `También me encuentras en` (`GitHub`, `LinkedIn`)
  - Form title: `Envíame un mensaje` · Fields: `Nombre`, `Correo electrónico`, `Asunto`, `Mensaje` · Submit: `Enviar mensaje` / `Enviando...`

**English (`en`):**

- Tabs: `Cover`, `What I Do`, `About`, `Contact`
- Cover:
  - Status: `Software Engineer · Available`
  - Headline line 1: `Building software, automations`
  - Headline line 2 (accent): `& AI agents built to scale.`
  - Subcopy: `Software engineer crafting end-to-end systems: fast web applications, reliable workflow automations, and production-ready AI agents.`
  - CTAs: `Explore specialties`, `Let's talk`
- What I Do:
  - Title: `What I build`
  - Subtitle: `Four pillars of modern software engineering—from product UI to intelligent automation.`
  - Counter: `04 areas`
  - Stack label: `Core toolbox`
  - Cards:
    1. `01` · `Product & Architecture` · `Full-Stack Web Engineering` · `End-to-end applications combining 100% responsive, accessible interfaces with fast, secure APIs and clean database modeling.` · Chips: `Next.js & React systems`, `REST APIs & data modeling`
    2. `02` · `Applied AI` · `AI Agents & Intelligent Workflows` · `Designing autonomous agents, custom tools (MCP / function calling), and reliable LLM orchestration built for real-world outcomes.` · Chips: `Tool-using agents`, `Multi-step orchestration`
    3. `03` · `Operational Leverage` · `Automations & Integrations` · `Resilient pipelines, webhooks, bots, and cross-service integrations that eliminate manual bottlenecks.` · Chips: `Webhooks & connectors`, `Automated workflows`
    4. `04` · `Sustainable Engineering` · `Quality, Performance & DevEx` · `Strict TypeScript, colocated automated testing, Core Web Vitals optimization, and modern tooling for high-velocity teams.` · Chips: `Testing + Oxlint/Oxfmt`, `Technical SEO & speed`
- About:
  - Title: `About`, Eyebrow: `Personal Dossier`
  - Experience sub: `shipping production software`
  - Workflow (`How I work`):
    1. `01` `Understand first` — `Align on the real problem and cleanest architecture before writing code.`
    2. `02` `Build & automate` — `Tight iterations, strict types, and zero unnecessary manual friction.`
    3. `03` `Measure & evolve` — `Real tests, verified speed, and calm code built to last.`
  - Editorial headline: `Product-minded engineering shaped by clarity and craft.`
  - Editorial body: `Beyond writing UI components or API routes, I focus on solving the whole system—from snappy, intuitive interfaces to automations and AI agents that multiply a team’s leverage.`
  - Principles:
    1. `Systems perspective` — `Connecting user experience, backend architecture, and long-term maintainability.`
    2. `Automate repetition` — `When a manual process slows a team down, I build a tool or agent to solve it.`
    3. `Speed with craft` — `Consistent shipping backed by automated tests, accessibility, and clean design.`
  - Focus (`Current focus`): `Full-Stack Systems`, `AI Agents`, `Workflow Automation`, `Web Performance`
- Contact:
  - Title: `Let's talk`
  - Subtitle: `Have a product, automation, or engineering challenge in mind? Reach out directly.`
  - Email label: `Direct email` · Copy: `Copy` / `Copied!`
  - Info rows: `Location`: `Venezuela · Remote (UTC-4)` | `Typical reply`: `Within 24 hours`
  - Socials title: `Find me elsewhere` (`GitHub`, `LinkedIn`)
  - Form title: `Send a message` · Fields: `Name`, `Email address`, `Subject`, `Message` · Submit: `Send message` / `Sending...`

---

## 5. Technical Architecture & Exact Versions

### 5.1 Exact Latest Dependencies (Zero `^` or `~`)

- **`dependencies`:**
  - `@hookform/resolvers`: `7.0.29`
  - `next`: `16.5.3`
  - `nodemailer`: `11.4.0`
  - `react`: `19.3.1`
  - `react-dom`: `19.3.1`
  - `react-hook-form`: `7.94.0`
  - `yup`: `1.7.1`
- **`devDependencies`:**
  - `@tailwindcss/postcss`: `4.3.5`
  - `@testing-library/jest-dom`: `8.0.0`
  - `@testing-library/react`: `16.3.3`
  - `@testing-library/user-event`: `14.6.15`
  - `@types/node`: `26.6.12`
  - `@types/nodemailer`: `8.0.2`
  - `@types/react`: `19.3.4`
  - `@types/react-dom`: `19.3.0`
  - `@vitejs/plugin-react`: `6.4.0`
  - `happy-dom`: `21.0.4`
  - `husky`: `9.1.7`
  - `lint-staged`: `17.7.1`
  - `oxfmt`: `0.84.0`
  - `oxlint`: `1.99.0`
  - `tailwindcss`: `4.3.5`
  - `typescript`: `7.1.2`
  - `vitest`: `5.1.2`

### 5.2 API & Security (`app/api/contact/route.ts`)

- Validate incoming JSON using shared Yup schema (`contactSchema`).
- Honeypot field `website`: if non-empty string, immediately return `{ success: true, msg: 'Email sent successfully.' }` (`200`) without invoking `transporter.sendMail`.
- Escape `name`, `email`, `subject`, `msg` via `escapeHtml()` before injecting into the HTML email body; strip `\r`/`\n` from `subject` and `email` headers via `sanitizeHeader()`.
- Use `from: process.env.EMAIL_USER` with `replyTo: email` so SMTP/DMARC passes cleanly.

### 5.3 Testing Convention (Strict Per-Directory `tests/` Folders)

- `helpers/security/tests/escapeHtml.test.ts`
- `helpers/yup/tests/contactSchema.test.ts`
- `app/api/contact/tests/route.test.ts`
- `hooks/tests/useContact.test.ts`
- `components/Tabs/Contact/tests/ContactForm.test.tsx`
- `components/Folder/tests/PortfolioFolder.test.tsx`

---

## 6. What's Left to the Builder

- Fine-tuning hover/focus transition curves inside `@media (prefers-reduced-motion: no-preference)`.
- Resolving any `tsconfig.json` adjustments required by `typescript@7.1.2` (e.g. deprecated `baseUrl`) and verifying `next build` passes cleanly.
- Setting up `vitest.config.ts` alias resolution matching `tsconfig.json`.
- Cleaning up unused legacy files and updating `metadata` in `app/layout.tsx` to reference `/img/jesus-valero-ghibli.jpg` for OpenGraph/Twitter previews.
