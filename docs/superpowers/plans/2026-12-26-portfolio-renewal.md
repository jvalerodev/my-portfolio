# Portfolio Renewal Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Renew `my-portfolio` into the approved **Tactile Folder** Software Engineer portfolio featuring Jesús Valero's Studio Ghibli waist-up portrait, Light/Dark themes, ES/EN bilingual support, Bun + Oxlint/Oxfmt tooling, exact latest dependencies, and colocated `tests/` coverage.

**Architecture:** A single-page Next.js 16 App Router site (`app/page.tsx` statically prerendered) built around an accessible 4-tab `PortfolioFolder` shell (`#cover`, `#craft`, `#about`, `#contact`). Styling uses Tailwind CSS v4 with `light-dark()` semantic tokens synced to `<meta name="color-scheme">` (zero-FOUC inline script), `next/font/google` (`Bricolage_Grotesque`, `Plus_Jakarta_Sans`, `JetBrains_Mono`), a typed ES/EN dictionary, and a hardened `/api/contact` Nodemailer route handler tested with Vitest + React Testing Library.

**Tech Stack:** Next.js `16.5.3`, React `19.3.1`, TypeScript `7.1.2`, Tailwind CSS `4.3.5`, Bun `1.5.0`, Oxlint `1.99.0`, Oxfmt `0.84.0`, React Hook Form `7.94.0`, Yup `1.7.1`, Nodemailer `11.4.0`, Vitest `5.1.2`, Testing Library `16.3.3`, Happy DOM `21.0.4`.

**Spec:** `docs/superpowers/specs/2026-12-26-portfolio-renewal-design.md`

## Global Constraints

- Package manager MUST be **Bun** (`bun.lock`); remove `pnpm-lock.yaml` and replace all `npx` references in Husky/lint-staged with `bunx`.
- Remove ESLint and Prettier completely (`eslint*`, `@typescript-eslint/*`, `prettier`, `eslint.config.mjs`, `.prettierrc.json`); use **`oxlint@1.99.0`** and **`oxfmt@0.84.0`**.
- Every dependency in `dependencies` and `devDependencies` MUST be pinned to its exact latest version (zero `^` or `~`).
- Every test file MUST live inside a `tests/` folder inside the directory it belongs to (never top-level `__tests__` or sibling `*.test.ts` outside `tests/`).
- Forbidden strings/links MUST NOT appear anywhere in UI or metadata: `"Mérida"`, Instagram, Facebook, phone number, birth age, or legacy clone projects.
- Strict zero-repetition across tabs: availability badge ONLY on Cover; Core Stack ONLY on What I Do; `5+ years` ONLY on About; email, `Venezuela`, and GitHub/LinkedIn ONLY on Contact.
- Use `next/image` with `priority` for `/img/jesus-valero-ghibli.jpg` (`object-cover object-top` inside `aspect-[4/5]`); respect `prefers-reduced-motion`; keep inputs `>= 16px` and `min-h-12`.

## Review Focus

- `localStorage` throws `SecurityError` (e.g., private browsing / blocked site data) when initializing or toggling theme or locale — app MUST still switch theme/locale in memory without crashing (pinned in Task 7 test).
- Malicious HTML/script tags (`<script>`, `<img onerror=...>`) or CRLF header injection (`\r\nBcc: evil@x.com`) in `/api/contact` payload — route MUST escape HTML in body and strip CR/LF from headers (pinned in Task 3 & Task 4 tests).
- Rapid double-click or network failure (`fetch` rejects or returns non-JSON 500) in `ContactForm` — button MUST disable while in-flight, surface a localized error message cleanly without unhandled rejection, and re-enable (pinned in Task 6 test).
- Bot fills hidden `website` honeypot field in `/api/contact` — route MUST return `200` silently without calling `transporter.sendMail` (pinned in Task 4 test).
- Invalid or unknown URL hash (`#unknown`) or keyboard wrap-around (`ArrowLeft` on first tab / `ArrowRight` on last tab / `Home` / `End`) on `PortfolioFolder` — component MUST stay on valid tab `#cover` for unknown hash and cycle cleanly via keyboard (pinned in Task 7 test).

---

### Task 1: Migrate to Bun, Switch to Oxlint/Oxfmt, and Pin Exact Latest Dependencies

**Files:**

- Delete: `pnpm-lock.yaml`, `eslint.config.mjs`, `.prettierrc.json`
- Create: `.oxlintrc.json`, `.oxfmtrc.json`, `vitest.config.ts`, `vitest.setup.ts`
- Modify: `package.json`, `next.config.js`, `tsconfig.json`, `.husky/pre-commit`, `lint-staged.config.js`, `README.md`

**Interfaces:**

- Produces: Working `bun install`, `bun run lint` (`oxlint .`), `bun run format:check` (`oxfmt --check .`), `bun run typecheck` (`tsc --noEmit`), and `bun run test` (`vitest run`) scripts with `@/*` alias resolution matching `tsconfig.json`.

- [ ] **Step 1: Remove legacy lockfile and ESLint/Prettier config files**

Run: `rm -f pnpm-lock.yaml eslint.config.mjs .prettierrc.json`

- [ ] **Step 2: Update `package.json` with exact latest versions and Bun/Oxc/Vitest scripts**

Set exact versions (no `^`/`~`) from Spec Section 5.1:

- `dependencies`: `@hookform/resolvers` (`7.0.29`), `next` (`16.5.3`), `nodemailer` (`11.4.0`), `react` (`19.3.1`), `react-dom` (`19.3.1`), `react-hook-form` (`7.94.0`), `yup` (`1.7.1`).
- `devDependencies`: `@tailwindcss/postcss` (`4.3.5`), `@testing-library/jest-dom` (`8.0.0`), `@testing-library/react` (`16.3.3`), `@testing-library/user-event` (`14.6.15`), `@types/node` (`26.6.12`), `@types/nodemailer` (`8.0.2`), `@types/react` (`19.3.4`), `@types/react-dom` (`19.3.0`), `@vitejs/plugin-react` (`6.4.0`), `happy-dom` (`21.0.4`), `husky` (`9.1.7`), `lint-staged` (`17.7.1`), `oxfmt` (`0.84.0`), `oxlint` (`1.99.0`), `tailwindcss` (`4.3.5`), `typescript` (`7.1.2`), `vitest` (`5.1.2`).
- `scripts`: `dev`, `build`, `start`, `lint` (`oxlint .`), `lint:fix` (`oxlint --fix .`), `format` (`oxfmt --write .`), `format:check` (`oxfmt --check .`), `typecheck` (`tsc --noEmit`), `test` (`vitest run`), `test:watch` (`vitest`), `prepare` (`husky`).
- Add `"packageManager": "bun@1.5.0"`.

- [ ] **Step 3: Install dependencies via Bun and verify `bun.lock` is generated**

Run: `bun install`
Expected: Exits `0` and generates `bun.lock` cleanly with zero unresolved peers.

- [ ] **Step 4: Create `.oxlintrc.json`, `.oxfmtrc.json`, `vitest.config.ts`, `vitest.setup.ts` and update `next.config.js`, `tsconfig.json`, `.husky/pre-commit`, `lint-staged.config.js`, `README.md`**

- `.oxlintrc.json`: enable `typescript`, `react`, `nextjs`, `jsx-a11y` plugins; set `no-unused-vars: "error"`, `typescript/no-explicit-any: "error"`; ignore `.next`, `node_modules`, `next-env.d.ts`, `docs`.
- `.oxfmtrc.json`: `singleQuote: true`, `semi: true`, `trailingComma: "none"`, `tabWidth: 2`, `useTabs: false`.
- `vitest.config.ts`: React plugin + `environment: 'happy-dom'`, `setupFiles: ['./vitest.setup.ts']`, `include: ['**/tests/**/*.test.{ts,tsx}']`, `resolve.alias` mapping `@` to repo root.
- `vitest.setup.ts`: import `@testing-library/jest-dom/vitest`, register `afterEach(cleanup)`.
- `next.config.js`: remove deprecated `compiler: { styledComponents: true }`, keep `reactStrictMode: true`.
- `tsconfig.json`: ensure TypeScript `7.1.2` compatibility (remove deprecated `baseUrl` if TS 7 flags it, use `./`-prefixed `paths` entries, add `@/lib/*` alias).
- `.husky/pre-commit`: replace Husky v8 shim with single line `bunx lint-staged`.
- `lint-staged.config.js`: run `bunx tsc --noEmit`, `bunx oxlint --fix`, `bunx oxfmt --write`.
- `README.md`: update description to reflect Bun, Next.js 16, TypeScript 7, Tailwind CSS v4, Oxlint/Oxfmt, Vitest, React Hook Form, Yup, and Nodemailer.

- [ ] **Step 5: Verify tooling commands run cleanly**

Run: `bunx oxlint --version && bunx oxfmt --version && bunx tsc --version && bunx vitest --version`
Expected: Prints `1.99.0`, `0.84.0`, `7.1.2`, and `5.1.2`.

- [ ] **Step 6: Commit toolchain migration**

```bash
git add -A
git commit -m "chore: migrate to bun, replace eslint/prettier with oxlint/oxfmt, and pin exact latest dependencies"
```

---

### Task 2: Stage Approved Studio Ghibli Portrait & Clean Up Legacy Files

**Files:**

- Create: `public/img/jesus-valero-ghibli.jpg` (copied from `/home/jesucristo/.gemini/antigravity/brain/a6b20e04-e4c7-46d9-95a2-4679e54979f8/ghibli_waist_up_portrait_1798308279875.jpg`)
- Delete: legacy unused images in `public/img/` (`airbnb-clone.png`, `apv.png`, `crm-react.png`, `fb-clone.png`, `github-search.png`, `messenger-clone.png`, `netflix-clone.png`, `nodesend.png`, `person.png`, `portfolio.png`, `web-developer.jpg`)
- Delete: obsolete legacy files (`styles/stars.css`, `config/axios.ts`, `context/visibility/context.ts`, `context/visibility/reducer.ts`, `context/visibility/state.tsx`, `hooks/useObserver.ts`, `hooks/useVisibility.ts`, `components/Alert/index.tsx`, `components/Spinner/index.tsx`, `components/Footer/index.tsx`, `components/Footer/data.ts`, `components/Header/*`, `components/Layout/*`, `components/Main/*`, `types/network.ts`, `types/portfolio.ts`, `types/service.ts`, `types/state.ts`, `types/typings.d.ts`)

**Interfaces:**

- Produces: `public/img/jesus-valero-ghibli.jpg` ready for `next/image` and clean workspace free of legacy dead code.

- [ ] **Step 1: Copy approved Studio Ghibli portrait into `public/img/jesus-valero-ghibli.jpg`**

Run: `cp /home/jesucristo/.gemini/antigravity/brain/a6b20e04-e4c7-46d9-95a2-4679e54979f8/ghibli_waist_up_portrait_1798308279875.jpg public/img/jesus-valero-ghibli.jpg && ls -lh public/img/jesus-valero-ghibli.jpg`
Expected: File exists and is non-empty.

- [ ] **Step 2: Remove legacy images and obsolete files**

Run: `rm -rf public/img/airbnb-clone.png public/img/apv.png public/img/crm-react.png public/img/fb-clone.png public/img/github-search.png public/img/messenger-clone.png public/img/netflix-clone.png public/img/nodesend.png public/img/person.png public/img/portfolio.png public/img/web-developer.jpg styles/stars.css config context hooks/useObserver.ts hooks/useVisibility.ts components/Alert components/Spinner components/Footer components/Header components/Layout components/Main types`

- [ ] **Step 3: Commit asset update and cleanup**

```bash
git add -A
git commit -m "chore: add approved studio ghibli hero portrait and remove legacy template files"
```

---

### Task 3: Security Helpers & Contact Validation Schema (TDD)

**Files:**

- Create: `helpers/security/escapeHtml.ts`
- Create: `helpers/security/tests/escapeHtml.test.ts`
- Modify: `helpers/yup/contactSchema.ts`
- Create: `helpers/yup/tests/contactSchema.test.ts`

**Interfaces:**

- Produces:
  - `escapeHtml(value: string): string` in `helpers/security/escapeHtml.ts`
  - `sanitizeHeader(value: string): string` in `helpers/security/escapeHtml.ts`
  - `createContactSchema(messages?: ContactValidationMessages)` and default `contactSchema` + `ContactFormValues` type in `helpers/yup/contactSchema.ts`

- [ ] **Step 1: Write failing tests in `helpers/security/tests/escapeHtml.test.ts` and `helpers/yup/tests/contactSchema.test.ts`**

`helpers/security/tests/escapeHtml.test.ts`:

```ts
import { describe, expect, it } from 'vitest';
import { escapeHtml, sanitizeHeader } from '../escapeHtml';

describe('escapeHtml', () => {
  it('escapes HTML special characters to prevent injection', () => {
    expect(escapeHtml(`<script>alert("x" & 'y')</script>`)).toBe(
      '&lt;script&gt;alert(&quot;x&quot; &amp; &#39;y&#39;)&lt;/script&gt;'
    );
  });

  it('strips CR and LF characters from headers', () => {
    expect(sanitizeHeader('Hello\r\nBcc: evil@example.com\nTest')).toBe(
      'Hello Bcc: evil@example.com Test'
    );
  });
});
```

`helpers/yup/tests/contactSchema.test.ts`:

```ts
import { describe, expect, it } from 'vitest';
import contactSchema, { createContactSchema } from '../contactSchema';

describe('contactSchema', () => {
  it('accepts valid trimmed contact payload', async () => {
    const valid = await contactSchema.validate({
      name: '  Alex Rivera  ',
      email: 'alex@example.com',
      subject: 'AI Agent project',
      msg: 'Let us collaborate.'
    });
    expect(valid.name).toBe('Alex Rivera');
  });

  it('rejects invalid email and empty fields with localized messages', async () => {
    const esSchema = createContactSchema({
      nameRequired: 'El nombre es obligatorio.',
      emailInvalid: 'Ingresa un correo válido.',
      emailRequired: 'El correo es obligatorio.',
      subjectRequired: 'El asunto es obligatorio.',
      msgRequired: 'El mensaje es obligatorio.'
    });
    await expect(
      esSchema.validate(
        { name: '', email: 'bad', subject: '', msg: '' },
        { abortEarly: false }
      )
    ).rejects.toThrow();
  });
});
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `bun run test helpers/security/tests/escapeHtml.test.ts helpers/yup/tests/contactSchema.test.ts`
Expected: FAIL because `escapeHtml.ts` and `createContactSchema` do not exist yet.

- [ ] **Step 3: Implement `helpers/security/escapeHtml.ts` and update `helpers/yup/contactSchema.ts`**

- `escapeHtml`: replaces `&`, `<`, `>`, `"`, `'` with HTML entities.
- `sanitizeHeader`: replaces `[\r\n]+` with a single space and trims.
- `createContactSchema(messages?)`: trims strings, validates required `name`, valid required `email`, required `subject`, required `msg`, and optional `website` honeypot string; exports `ContactFormValues` and default `contactSchema`.

- [ ] **Step 4: Run tests to verify they pass**

Run: `bun run test helpers/security/tests/escapeHtml.test.ts helpers/yup/tests/contactSchema.test.ts`
Expected: PASS (all tests green).

- [ ] **Step 5: Commit**

```bash
git add helpers/security helpers/yup
git commit -m "feat: add html escaping security helpers and localized yup contact schema with tests"
```

---

### Task 4: Harden `/api/contact` Route Handler (TDD)

**Files:**

- Modify: `app/api/contact/route.ts`
- Create: `app/api/contact/tests/route.test.ts`

**Interfaces:**

- Consumes: `contactSchema` from `@/helpers/yup/contactSchema`, `escapeHtml` & `sanitizeHeader` from `@/helpers/security/escapeHtml`, `transporter` from `@/helpers/nodemailer/transporter`.
- Produces: `POST(request: Request): Promise<NextResponse>` returning `{ success: boolean; msg: string }` with HTTP `200`, `400`, or `502`.

- [ ] **Step 1: Write failing tests in `app/api/contact/tests/route.test.ts`**

Test cases (mocking `@/helpers/nodemailer/transporter`):

1. Returns `400` on invalid JSON body.
2. Returns `400` on missing/invalid fields.
3. Silently returns `200` without calling `sendMail` when honeypot `website` is populated.
4. Escapes HTML in `name`, `email`, `subject`, `msg`, strips CRLF from `subject`/`replyTo`, uses `EMAIL_USER` as `from` and visitor email as `replyTo`, and returns `200`.
5. Returns `502` when `transporter.sendMail` throws.

- [ ] **Step 2: Run test to verify failures**

Run: `bun run test app/api/contact/tests/route.test.ts`
Expected: FAIL on honeypot & HTML escaping assertions.

- [ ] **Step 3: Update `app/api/contact/route.ts`**

Implement JSON parsing, honeypot short-circuit, `contactSchema.validate(body)`, `escapeHtml` on body fields, `sanitizeHeader` on subject/replyTo, `from: process.env.EMAIL_USER`, `replyTo: safeEmail`, and `502` error handling.

- [ ] **Step 4: Run test to verify it passes**

Run: `bun run test app/api/contact/tests/route.test.ts`
Expected: PASS (all 5 tests green).

- [ ] **Step 5: Commit**

```bash
git add app/api/contact
git commit -m "fix(api): escape html, sanitize headers, and add honeypot protection to contact route"
```

---

### Task 5: Design Tokens, Typography, Root Layout, Providers & ES/EN Dictionary

**Files:**

- Modify: `styles/globals.css`
- Create: `lib/i18n/dictionary.ts`
- Create: `lib/theme/theme.ts`
- Modify: `app/providers.tsx`
- Modify: `app/layout.tsx`

**Interfaces:**

- Produces:
  - `Locale = 'es' | 'en'`, `FolderTabId = 'cover' | 'craft' | 'about' | 'contact'`, `dictionary: Record<Locale, PortfolioCopy>`, `SOCIAL_LINKS`, `DIRECT_EMAIL`, `CAREER_START_YEAR` in `lib/i18n/dictionary.ts`.
  - `ColorSchemePreference = 'light' | 'dark' | 'system'`, `ResolvedTheme = 'light' | 'dark'`, `readStoredColorScheme()`, `applyColorScheme()`, `computeNextColorScheme()` in `lib/theme/theme.ts`.
  - `useTheme()`, `useLocale()`, `Providers` in `app/providers.tsx`.
  - Root CSS custom properties (`--bg-outer`, `--bg-paper`, `--bg-card`, `--bg-warm`, `--bg-sage`, `--bg-clay`, `--bg-input`, `--text-primary`, `--text-muted`, `--accent`, `--border-hairline`, `--btn-primary-bg`, `--btn-primary-fg`, `--status-green`, `--status-error`, `--tab-*-bg`, `--tab-*-fg`) synced via `color-scheme: light dark` and `light-dark()`.

- [ ] **Step 1: Implement `lib/i18n/dictionary.ts` with exact approved ES & EN copy from Spec Section 4.4**

Ensure zero occurrences of `"Mérida"`, Instagram, Facebook, phone number, or birth age. Include `DIRECT_EMAIL = 'jvalerodev@gmail.com'`, `CAREER_START_YEAR = 2021`, and `SOCIAL_LINKS` containing ONLY GitHub (`https://github.com/jvalerodev`, `@jvalerodev`) and LinkedIn (`https://www.linkedin.com/in/jesusvalerog`, `jesusvalerog`).

- [ ] **Step 2: Implement `lib/theme/theme.ts` following Modern Web Guidance `dark-mode-toggle`**

Wrap all `localStorage` access in `try/catch`; update `<meta name="color-scheme">` content (`light`, `dark`, or `light dark`); store explicit override only when it differs from OS `prefers-color-scheme` and remove storage key when reverting to match OS; support `storage` event syncing across tabs.

- [ ] **Step 3: Implement `styles/globals.css`**

Define Tailwind v4 `@import 'tailwindcss';`, `@theme` font mappings (`--font-display`, `--font-sans`, `--font-mono`), `:root` `color-scheme: light dark` + `:has(> head > meta[name="color-scheme"][content="dark"|"light"])` overrides, all `light-dark()` semantic tokens from Spec Section 4.2, `.paper-dots` subtle dot-grid background, focus-visible ring styles, and `@media (prefers-reduced-motion: no-preference)` transitions. Ensure `html` scrolls naturally (NO `overflow: hidden`, NO `snap-mandatory`).

- [ ] **Step 4: Update `app/providers.tsx` and `app/layout.tsx`**

- `app/providers.tsx`: Provide `ThemeContext` and `LocaleContext`. Default SSR locale = `'en'`; on client effect read `localStorage.getItem('portfolio-locale')` (guarded in `try/catch`) or fallback to `navigator.language.toLowerCase().startsWith('es') ? 'es' : 'en'`, updating `document.documentElement.lang`.
- `app/layout.tsx`: Load `Bricolage_Grotesque`, `Plus_Jakarta_Sans`, and `JetBrains_Mono` via `next/font/google`; set `<meta name="color-scheme" content="light dark" />` + tiny inline FOUC-prevention `<script>` (wrapped in `try/catch`); update `metadata` title to `'Jesús Valero — Software Engineer'`, description covering Full-Stack Web, AI Agents & Automations, and OpenGraph/Twitter image to `'/img/jesus-valero-ghibli.jpg'`.

- [ ] **Step 5: Verify TypeScript compilation**

Run: `bun run typecheck`
Expected: Exits `0` with no errors in `lib/`, `app/layout.tsx`, or `app/providers.tsx` (note `app/page.tsx` will be updated in Task 7; if `app/page.tsx` still imports deleted components, replace `app/page.tsx` temporarily or verify in Task 7).

- [ ] **Step 6: Commit design tokens, layout, providers, and dictionary**

```bash
git add styles/globals.css lib app/layout.tsx app/providers.tsx
git commit -m "feat: add tactile folder design tokens, next/font typography, theme/locale providers, and es/en dictionary"
```

---

### Task 6: Contact Hook & Balanced Contact Tab (TDD)

**Files:**

- Modify: `hooks/useContact.ts`
- Create: `hooks/tests/useContact.test.ts`
- Create: `components/Tabs/Contact/ContactInfo.tsx`
- Create: `components/Tabs/Contact/ContactForm.tsx`
- Create: `components/Tabs/Contact/index.tsx`
- Create: `components/Tabs/Contact/tests/ContactForm.test.tsx`

**Interfaces:**

- Consumes: `createContactSchema`, `ContactFormValues` from `@/helpers/yup/contactSchema`; `useLocale` from `@/app/providers`; `DIRECT_EMAIL`, `SOCIAL_LINKS` from `@/lib/i18n/dictionary`.
- Produces: `useContact()` hook (using native `fetch('/api/contact', ...)` with timeout cleanup & localized error handling) and `ContactTab` component.

- [ ] **Step 1: Write failing tests in `hooks/tests/useContact.test.ts` and `components/Tabs/Contact/tests/ContactForm.test.tsx`**

Test cases:

- `useContact.test.ts`: submits via native `fetch` POST `/api/contact`, sets `loading` during flight, resets form on `200`, handles non-JSON/network rejection gracefully without throwing, cleans up status timeout on unmount.
- `ContactForm.test.tsx`: renders visible `<label>`s for all 4 fields (`name`, `email`, `subject`, `msg`), links validation errors via `aria-describedby` + `aria-invalid="true"` on invalid submit, disables submit button while request is pending (prevents double-submit), announces success via `role="status"`, renders copy-email button with clipboard feedback, renders `Venezuela`, GitHub, and LinkedIn, and asserts absence of `Mérida`, `Instagram`, `Facebook`.

- [ ] **Step 2: Run tests to verify they fail**

Run: `bun run test hooks/tests/useContact.test.ts components/Tabs/Contact/tests/ContactForm.test.tsx`
Expected: FAIL (new components / `fetch`-based hook not yet implemented).

- [ ] **Step 3: Implement `hooks/useContact.ts`, `ContactInfo.tsx`, `ContactForm.tsx`, and `Contact/index.tsx`**

- `hooks/useContact.ts`: native `fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })`, `yupResolver(schema)` built from current locale's validation messages, `mode: 'onBlur'`, `reValidateMode: 'onChange'`, `try/catch` around `res.json()`, `useEffect` timeout cleanup.
- `ContactInfo.tsx`: Clay direct-email card with Copy button (`navigator.clipboard?.writeText` guarded in `try/catch`, `aria-live="polite"`), hairline info card (`Venezuela · Remoto (UTC-4)` / `Venezuela · Remote (UTC-4)` + reply time), and `grid-cols-2` social cards for **GitHub** and **LinkedIn** ONLY.
- `ContactForm.tsx`: Accessible 4-field form with `<label>`, `autoComplete`, `type="email"` with `autoCorrect="off" autoCapitalize="none" spellCheck={false}`, `text-base` (`>= 16px`), `min-h-12`, hidden honeypot input `website` (`tabIndex={-1}`, `aria-hidden="true"`), submit button disabled only when `loading`, and `role="status"` feedback banner.
- `Contact/index.tsx`: Header (no duplicate availability badge) + equal-height `grid-cols-1 lg:grid-cols-12 items-stretch gap-6` pairing `ContactInfo` (`col-span-5`) and `ContactForm` (`col-span-7`).

- [ ] **Step 4: Run tests to verify they pass**

Run: `bun run test hooks/tests/useContact.test.ts components/Tabs/Contact/tests/ContactForm.test.tsx`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add hooks components/Tabs/Contact
git commit -m "feat(contact): implement fetch-based contact hook, balanced contact tab, and colocated tests"
```

---

### Task 7: Tactile Folder Shell, Icons, Cover/WhatIDo/About Tabs & `app/page.tsx` (TDD)

**Files:**

- Create: `components/Icons/index.tsx`
- Create: `components/Tabs/Cover/index.tsx`
- Create: `components/Tabs/WhatIDo/index.tsx`
- Create: `components/Tabs/About/index.tsx`
- Create: `components/Folder/FolderControls.tsx`
- Create: `components/Folder/PortfolioFolder.tsx`
- Create: `components/Folder/tests/PortfolioFolder.test.tsx`
- Modify: `app/page.tsx`

**Interfaces:**

- Consumes: `useTheme`, `useLocale` from `@/app/providers`; `dictionary`, `FolderTabId`, `CAREER_START_YEAR` from `@/lib/i18n/dictionary`; `ContactTab` from `@/components/Tabs/Contact`.
- Produces: Complete `PortfolioFolder` interactive dossier rendered by `app/page.tsx`.

- [ ] **Step 1: Write failing tests in `components/Folder/tests/PortfolioFolder.test.tsx`**

Test cases:

1. Renders Cover tab by default with single `<h1>`, Studio Ghibli portrait `<img>`, availability status, and CTAs that switch directly to `What I Do` and `Contact`.
2. Keyboard navigation on `role="tablist"`: `ArrowRight`, `ArrowLeft` (wrapping cleanly), `Home`, and `End` move focus and activate the target tab.
3. Unknown URL hash (`#unknown`) keeps `#cover` active; valid hash (`#about`) activates About tab.
4. Language toggle switches visible copy cleanly between `EN` and `ES` and updates `document.documentElement.lang`.
5. Theme toggle switches `<meta name="color-scheme">` cleanly even when `localStorage.getItem`/`setItem` throws `SecurityError`.
6. Strict zero-repetition & forbidden-content checks across all 4 tabs:
   - `jvalerodev@gmail.com` and `Venezuela` appear ONLY in Contact panel.
   - `5+` / experience highlight appears ONLY in About panel.
   - Availability status appears ONLY in Cover panel.
   - `"Mérida"`, `"Instagram"`, `"Facebook"` never appear in any panel.

- [ ] **Step 2: Run test to verify it fails**

Run: `bun run test components/Folder/tests/PortfolioFolder.test.tsx`
Expected: FAIL because `PortfolioFolder` does not exist yet.

- [ ] **Step 3: Implement `Icons`, `CoverTab`, `WhatIDoTab`, `AboutTab`, `FolderControls`, `PortfolioFolder`, and `app/page.tsx`**

- `components/Icons/index.tsx`: Lightweight accessible inline SVG icons (`aria-hidden="true"`) for specialties (`LayersIcon`, `SparklesIcon`, `WorkflowIcon`, `ShieldIcon`), principles (`CompassIcon`, `CpuIcon`, `ZapIcon`), GitHub, LinkedIn, Sun, Moon, Copy, Check, ArrowUpRight.
- `components/Tabs/Cover/index.tsx`: Split 12-col hero (`col-span-7` copy + `col-span-5` archival mat frame holding `next/image` `/img/jesus-valero-ghibli.jpg` with `priority`, `fill`, `sizes="(max-width: 768px) 260px, 340px"`, `object-cover object-top`), single `<h1>`, availability status, and `onNavigateTab` CTA buttons.
- `components/Tabs/WhatIDo/index.tsx`: Asymmetric `7/5` + `5/7` Bento cards with neutral/warm/sage surfaces + single consolidated Core Toolbox strip.
- `components/Tabs/About/index.tsx`: `5/7` editorial dossier (`${years}+` experience card + 3-step vertical workflow on left; headline/bio + 3 icon principles + sage current-focus strip on right), receiving `currentYear` prop from server component `app/page.tsx` to avoid client hydration mismatch.
- `components/Folder/FolderControls.tsx`: Compact accessible ES/EN and Light/Dark `<button type="button">` toggles.
- `components/Folder/PortfolioFolder.tsx`: Full Tactile Folder shell with single-row `overflow-x-auto flex-nowrap` `role="tablist"`, non-color active tab border indicator + bottom merge, `role="tabpanel"` panels, URL hash sync, and slim footer (`JESÚS VALERO · SOFTWARE ENGINEER` + `© ${currentYear}`).
- `app/page.tsx`: Server Component computing `const currentYear = new Date().getFullYear();` and rendering `<PortfolioFolder currentYear={currentYear} />`.

- [ ] **Step 4: Run test to verify it passes**

Run: `bun run test components/Folder/tests/PortfolioFolder.test.tsx`
Expected: PASS (all assertions green).

- [ ] **Step 5: Commit**

```bash
git add components app/page.tsx
git commit -m "feat: build tactile folder portfolio shell, tabs, and colocated tests"
```

---

### Task 8: Full Verification Suite & Visual QA

**Files:**

- Verify all repository files (no leftover unused files, clean git status)

- [ ] **Step 1: Run full static analysis, formatting check, unit/component tests, and production build**

Run: `bun run typecheck && bun run lint && bun run format:check && bun run test && bun run build`
Expected: Every single command exits `0` with zero errors or warnings.

- [ ] **Step 2: Visual & interactive browser QA**

Start `bun run dev` and verify via browser subagent across Desktop (`1280px`) and Mobile (`375px`):

- Light & Dark mode switching without flash or contrast issues.
- ES / EN language switching across all 4 tabs.
- Studio Ghibli waist-up portrait crisp framing on Cover tab.
- Balanced zero-dead-space Contact tab on Desktop with Venezuela-only location and GitHub/LinkedIn only.
- Zero console errors or hydration warnings.

- [ ] **Step 3: Verify git status & exact-version lockfile integrity**

Run: `git status -sb && node -e "const p=require('./package.json'); const bad=[...Object.entries(p.dependencies),...Object.entries(p.devDependencies)].filter(([,v])=>/^[\^~]/.test(v)); if(bad.length){console.error(bad); process.exit(1);} console.log('All dependency versions are exact!');"`
Expected: Clean working tree and `All dependency versions are exact!`.
