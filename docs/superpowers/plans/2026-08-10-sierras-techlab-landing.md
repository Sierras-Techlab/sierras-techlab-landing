# Sierras Techlab Landing Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build and deploy a Spanish, conversion-focused, SEO-ready public website for Sierras Techlab with five routes, a Web3Forms contact flow, the Bastardos case study, and a clean boundary for a future private dashboard.

**Architecture:** Use a Next.js App Router application with server components by default, small client components only for interactive behavior, and content modeled as typed data. Shared layout, metadata helpers, service-page templates, analytics events, and contact interfaces keep the public site consistent while reserving `/dashboard` as a separate future application area.

**Tech Stack:** Next.js, React, TypeScript, CSS Modules plus global CSS variables, Vitest, React Testing Library, Playwright, Web3Forms, Vercel Analytics.

## Global Constraints

- Framework: Next.js with App Router; language: TypeScript.
- Initial content language: Spanish only.
- Deployment target: Vercel using the existing Sierras Techlab domain.
- Public routes: `/`, `/paginas-web-carlos-paz`, `/sistemas-de-gestion`, `/automatizacion-de-procesos`, `/integraciones`.
- Future `/dashboard` must remain structurally separate and must use authentication and `noindex` when implemented.
- Main CTA copy: `Contanos tu idea`; secondary CTA copy: `Ver soluciones`.
- Brand colors: `#0D1117`, `#22C55E`, `#4ADE80`, `#2B313A`, `#FFFFFF`.
- Primary brand treatment: green logo on a dark background.
- Contact destination: `contacto@sierrastechlab.com`.
- WhatsApp contacts: Uriel `+54 9 3541 203098`; Valentín `+54 9 3541 234759`; equal visual hierarchy.
- Team roles: Uriel Alessandro and Valentín Cáceres, both `Co-founder & Full-stack Developer`.
- Do not claim Sierras Techlab built `bastardos.com.ar`; do not invent quantitative results for the Bastardos case.
- Accessibility target: WCAG AA contrast, keyboard operation, visible focus, labeled fields, announced form status, comfortable touch targets, and reduced-motion support.
- Web3Forms access key must be read from `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` and never committed.
- Prefer server components and rendered HTML; add client JavaScript only for menu, form, and analytics interactions.

---

## Planned File Map

```text
app/
  automatizacion-de-procesos/page.tsx    Unique SEO service route
  globals.css                            Tokens, reset, shared layout and accessibility rules
  integraciones/page.tsx                 Unique SEO service route
  layout.tsx                             Root metadata, fonts, analytics, header and footer
  manifest.ts                            PWA/browser metadata
  not-found.tsx                          Branded 404 with recovery links
  page.tsx                               Conversion-focused home composition
  paginas-web-carlos-paz/page.tsx        Local web/e-commerce route
  robots.ts                              Crawl rules and sitemap reference
  sitemap.ts                             Public URL inventory
  sistemas-de-gestion/page.tsx           Management-system route
components/
  analytics/TrackedLink.tsx              Link click events
  case-study/BastardosCase.tsx           Case narrative and screenshot gallery
  contact/ContactForm.tsx                Web3Forms state machine and accessible UI
  contact/contact-schema.ts              Pure form validation and payload helpers
  contact/ContactSection.tsx             Form plus alternative channels
  home/Hero.tsx                          Home hero
  home/Process.tsx                       Five-step delivery process
  home/Services.tsx                      Service cards and internal links
  home/Support.tsx                       Recurring support proposition
  home/Team.tsx                          Founders and LinkedIn links
  home/Transformations.tsx               Before/after value story
  layout/Footer.tsx                      Footer navigation and contacts
  layout/Header.tsx                      Responsive navigation shell
  layout/MobileMenu.tsx                  Keyboard-accessible client menu
  service/ServicePage.tsx                Shared service-page presentation
content/
  services.ts                            Typed unique copy and metadata for four services
  site.ts                                Brand, navigation, team and contact constants
lib/
  analytics.ts                           Typed event-name interface
  metadata.ts                            Canonical and social metadata helper
  structured-data.ts                     JSON-LD builders
public/
  brand/                                 Approved SVG brand assets copied from source folder
  cases/bastardos/                       Two approved initial screenshots
tests/
  e2e/site.spec.ts                       Cross-route, navigation and responsive smoke tests
  unit/contact-schema.test.ts            Form validation and payload tests
  unit/metadata.test.ts                  Metadata and canonical tests
  unit/sitemap.test.ts                   Public crawl inventory test
vitest.config.ts                         Unit/component test configuration
vitest.setup.ts                          DOM matcher setup
playwright.config.ts                     Browser-test configuration
```

## Task 1: Bootstrap the application and quality gates

**Files:**
- Create: `package.json`
- Create: `next.config.ts`
- Create: `tsconfig.json`
- Create: `eslint.config.mjs`
- Create: `vitest.config.ts`
- Create: `vitest.setup.ts`
- Create: `playwright.config.ts`
- Create: `app/layout.tsx`
- Create: `app/page.tsx`
- Create: `app/globals.css`
- Create: `.env.example`
- Modify: `.gitignore`

**Interfaces:**
- Produces: npm scripts `dev`, `build`, `lint`, `test`, `test:watch`, and `test:e2e`.
- Produces: `@/*` path alias mapped to the repository root.

- [ ] **Step 1: Scaffold Next.js into a temporary directory and move only generated application files into the repository**

Run:

```bash
pnpm dlx create-next-app@latest /tmp/sierras-techlab-bootstrap --ts --eslint --app --no-tailwind --src-dir=false --import-alias='@/*' --use-pnpm
```

Expected: a current stable Next.js App Router project exists at `/tmp/sierras-techlab-bootstrap`; the existing `docs/` and `.git/` remain untouched.

- [ ] **Step 2: Move the generated project files into the repository and remove generated demo assets**

Copy `app/`, `public/`, configuration files, lockfile, `package.json`, and `.gitignore` from the temporary directory. Remove only the generated Next.js logos and demo CSS content. Do not remove `docs/`.

- [ ] **Step 3: Add the test and analytics dependencies**

Run:

```bash
pnpm add @vercel/analytics
pnpm add -D vitest @vitejs/plugin-react jsdom @testing-library/react @testing-library/jest-dom @playwright/test
pnpm exec playwright install chromium
```

Expected: dependencies and lockfile are updated successfully.

- [ ] **Step 4: Add deterministic scripts to `package.json`**

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint .",
    "test": "vitest run",
    "test:watch": "vitest",
    "test:e2e": "playwright test"
  }
}
```

- [ ] **Step 5: Configure Vitest and its DOM setup**

```ts
// vitest.config.ts
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import path from "node:path";

export default defineConfig({
  plugins: [react()],
  test: { environment: "jsdom", setupFiles: ["./vitest.setup.ts"] },
  resolve: { alias: { "@": path.resolve(__dirname, ".") } },
});
```

```ts
// vitest.setup.ts
import "@testing-library/jest-dom/vitest";
```

- [ ] **Step 6: Configure Playwright against the production build**

```ts
import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests/e2e",
  use: { baseURL: "http://127.0.0.1:3000", trace: "on-first-retry" },
  projects: [
    { name: "desktop-chromium", use: { ...devices["Desktop Chrome"] } },
    { name: "mobile-chromium", use: { ...devices["Pixel 7"] } },
  ],
  webServer: {
    command: "pnpm build && pnpm start",
    url: "http://127.0.0.1:3000",
    reuseExistingServer: !process.env.CI,
  },
});
```

- [ ] **Step 7: Add the environment contract**

```dotenv
# .env.example
NEXT_PUBLIC_SITE_URL=https://sierrastechlab.com
NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY=replace-with-web3forms-key
```

Confirm `.env*` is ignored while `!.env.example` is tracked.

- [ ] **Step 8: Run the empty quality gates**

Run: `pnpm lint && pnpm test && pnpm build`

Expected: all commands exit `0`.

- [ ] **Step 9: Commit**

```bash
git add package.json pnpm-lock.yaml next.config.ts tsconfig.json eslint.config.mjs vitest.config.ts vitest.setup.ts playwright.config.ts app public .env.example .gitignore
git commit -m "chore: bootstrap Sierras Techlab website"
```

## Task 2: Establish brand assets, tokens, and shared site data

**Files:**
- Create: `public/brand/sierras-techlab-logo-dark.svg`
- Create: `public/brand/sierras-techlab-logo-light.svg`
- Create: `public/brand/sierras-techlab-mark-green.svg`
- Create: `public/cases/bastardos/dashboard.png`
- Create: `public/cases/bastardos/login.png`
- Create: `content/site.ts`
- Modify: `app/globals.css`
- Test: `tests/unit/site-content.test.ts`

**Interfaces:**
- Produces: `siteConfig`, `navigation`, `teamMembers`, `contactChannels`, and `transformations` from `content/site.ts`.
- Produces: CSS custom properties `--color-ink`, `--color-green`, `--color-green-light`, `--color-slate`, `--color-white`.

- [ ] **Step 1: Write a failing content-contract test**

```ts
import { describe, expect, it } from "vitest";
import { contactChannels, siteConfig, teamMembers } from "@/content/site";

describe("site content", () => {
  it("exposes the approved conversion and contact data", () => {
    expect(siteConfig.primaryCta).toBe("Contanos tu idea");
    expect(siteConfig.email).toBe("contacto@sierrastechlab.com");
    expect(contactChannels.filter((item) => item.kind === "whatsapp")).toHaveLength(2);
    expect(teamMembers.map((member) => member.role)).toEqual([
      "Co-founder & Full-stack Developer",
      "Co-founder & Full-stack Developer",
    ]);
  });
});
```

- [ ] **Step 2: Run the test and confirm the missing-module failure**

Run: `pnpm test -- tests/unit/site-content.test.ts`

Expected: FAIL because `@/content/site` does not exist.

- [ ] **Step 3: Implement typed site data**

Define `ContactChannel` and `TeamMember` types. Use these exact values:

```ts
export const siteConfig = {
  name: "Sierras Techlab",
  email: "contacto@sierrastechlab.com",
  locale: "es_AR",
  primaryCta: "Contanos tu idea",
  secondaryCta: "Ver soluciones",
} as const;

export const teamMembers = [
  { name: "Uriel Alessandro", role: "Co-founder & Full-stack Developer", linkedin: "https://www.linkedin.com/in/uriel-alessandro-8618b421a/" },
  { name: "Valentín Cáceres", role: "Co-founder & Full-stack Developer", linkedin: "https://www.linkedin.com/in/valentin-caceres15223/" },
] as const;
```

Add both `wa.me` URLs with E.164 digits `5493541203098` and `5493541234759`, and the prefilled text `Hola, quiero conversar sobre una solución digital para mi negocio.`.

- [ ] **Step 4: Copy approved assets without modifying the originals**

Copy the appropriate green-on-dark, dark-on-light, and green-mark SVGs from the supplied vector folder into `public/brand/`. Copy the two supplied Bastardos PNG screenshots into `public/cases/bastardos/` using the normalized names in the file map.

- [ ] **Step 5: Implement global tokens and base accessibility rules**

Set the five approved colors, container widths, spacing scale, `color-scheme: dark`, visible `:focus-visible`, minimum button/link touch size, selection colors, body background, heading balance, and:

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    scroll-behavior: auto !important;
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

- [ ] **Step 6: Run tests and lint**

Run: `pnpm test -- tests/unit/site-content.test.ts && pnpm lint`

Expected: PASS and exit `0`.

- [ ] **Step 7: Commit**

```bash
git add public/brand public/cases content/site.ts app/globals.css tests/unit/site-content.test.ts
git commit -m "feat: add Sierras Techlab brand foundation"
```

## Task 3: Build metadata, structured data, sitemap, robots, and manifest

**Files:**
- Create: `lib/metadata.ts`
- Create: `lib/structured-data.ts`
- Create: `app/sitemap.ts`
- Create: `app/robots.ts`
- Create: `app/manifest.ts`
- Modify: `app/layout.tsx`
- Test: `tests/unit/metadata.test.ts`
- Test: `tests/unit/sitemap.test.ts`

**Interfaces:**
- Produces: `buildMetadata({ title, description, path }): Metadata`.
- Produces: `buildOrganizationJsonLd(siteUrl: string)` and `buildWebsiteJsonLd(siteUrl: string)`.
- Produces: `PUBLIC_ROUTES` as the exact five public paths.

- [ ] **Step 1: Write failing tests for canonical metadata and crawl inventory**

```ts
import { expect, it } from "vitest";
import { buildMetadata } from "@/lib/metadata";

it("builds an absolute canonical and Spanish Open Graph metadata", () => {
  const metadata = buildMetadata({ title: "Sistemas de gestión", description: "Software a medida para PyMEs.", path: "/sistemas-de-gestion" });
  expect(metadata.alternates?.canonical?.toString()).toBe("https://sierrastechlab.com/sistemas-de-gestion");
  expect(metadata.openGraph?.locale).toBe("es_AR");
});
```

```ts
import { expect, it } from "vitest";
import { PUBLIC_ROUTES } from "@/app/sitemap";

it("lists only the five approved public routes", () => {
  expect(PUBLIC_ROUTES).toEqual(["/", "/paginas-web-carlos-paz", "/sistemas-de-gestion", "/automatizacion-de-procesos", "/integraciones"]);
  expect(PUBLIC_ROUTES).not.toContain("/dashboard");
});
```

- [ ] **Step 2: Run tests and confirm missing-module failures**

Run: `pnpm test -- tests/unit/metadata.test.ts tests/unit/sitemap.test.ts`

Expected: FAIL because helpers and route inventory do not exist.

- [ ] **Step 3: Implement the metadata helper**

Read `NEXT_PUBLIC_SITE_URL`, defaulting to `https://sierrastechlab.com` for build-time metadata. Return unique title, description, canonical, Open Graph, and Twitter card fields. Use `%s | Sierras Techlab` in root metadata rather than repeating long boilerplate titles.

- [ ] **Step 4: Implement valid JSON-LD builders**

Return plain serializable objects for `Organization` and `WebSite`. Include brand name, canonical URL, email, both founders in `founder`, and both LinkedIn URLs in `sameAs`. Do not include an unverified street address, opening hours, ratings, or reviews.

- [ ] **Step 5: Implement sitemap, robots, and manifest**

The sitemap must expose only `PUBLIC_ROUTES`; robots must allow `/`, disallow `/dashboard/`, and reference the absolute sitemap URL. The manifest must use the approved name, short name, dark background, green theme, and `/` start URL.

- [ ] **Step 6: Add root metadata, JSON-LD, and Vercel Analytics to `app/layout.tsx`**

Render JSON-LD using `JSON.stringify()` in `script type="application/ld+json"`. Add `<Analytics />` after the page content. Set `<html lang="es">`.

- [ ] **Step 7: Run focused tests, lint, and build**

Run: `pnpm test -- tests/unit/metadata.test.ts tests/unit/sitemap.test.ts && pnpm lint && pnpm build`

Expected: all commands exit `0`; build output lists sitemap and robots routes.

- [ ] **Step 8: Commit**

```bash
git add lib app/layout.tsx app/sitemap.ts app/robots.ts app/manifest.ts tests/unit/metadata.test.ts tests/unit/sitemap.test.ts
git commit -m "feat: add SEO and crawl foundation"
```

## Task 4: Build responsive site chrome and tracked links

**Files:**
- Create: `lib/analytics.ts`
- Create: `components/analytics/TrackedLink.tsx`
- Create: `components/layout/Header.tsx`
- Create: `components/layout/MobileMenu.tsx`
- Create: `components/layout/Footer.tsx`
- Create: `components/layout/layout.module.css`
- Modify: `app/layout.tsx`
- Test: `tests/unit/mobile-menu.test.tsx`

**Interfaces:**
- Produces: `trackSiteEvent(name: SiteEventName, properties?: Record<string, string>): void`.
- Produces: `TrackedLink` with `eventName`, optional `eventProperties`, and standard anchor props.
- Consumes: `navigation`, `contactChannels`, `teamMembers` from `content/site.ts`.

- [ ] **Step 1: Write a failing keyboard/menu test**

```tsx
import { fireEvent, render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { MobileMenu } from "@/components/layout/MobileMenu";

it("opens, announces state, and closes with Escape", () => {
  render(<MobileMenu />);
  const button = screen.getByRole("button", { name: /abrir menú/i });
  fireEvent.click(button);
  expect(button).toHaveAttribute("aria-expanded", "true");
  expect(screen.getByRole("navigation", { name: /navegación móvil/i })).toBeVisible();
  fireEvent.keyDown(document, { key: "Escape" });
  expect(button).toHaveAttribute("aria-expanded", "false");
});
```

- [ ] **Step 2: Run the test and confirm failure**

Run: `pnpm test -- tests/unit/mobile-menu.test.tsx`

Expected: FAIL because `MobileMenu` does not exist.

- [ ] **Step 3: Implement typed analytics and tracked anchors**

Use `track` from `@vercel/analytics`. Define event names: `cta_click`, `service_click`, `whatsapp_click`, `email_click`, `linkedin_click`, `form_success`. `TrackedLink` must track before normal navigation and must not prevent default browser behavior.

- [ ] **Step 4: Implement Header and MobileMenu**

Use a server `Header` plus a small client `MobileMenu`. Include logo, four anchor links, service routes, and CTA. On open: set `aria-expanded`, move focus to the first menu link, prevent background scroll, and close on Escape or link selection. Restore focus to the trigger on Escape.

- [ ] **Step 5: Implement Footer**

Show navigation, email, both WhatsApp links with equal presentation, both LinkedIn links, `Villa Carlos Paz, Córdoba`, and the current year. Do not show a street address.

- [ ] **Step 6: Wire chrome into the root layout**

Order: skip link, Header, `<main id="contenido">`, Footer, Analytics. Ensure the skip link becomes visible on focus.

- [ ] **Step 7: Run test, lint, and build**

Run: `pnpm test -- tests/unit/mobile-menu.test.tsx && pnpm lint && pnpm build`

Expected: all commands exit `0`.

- [ ] **Step 8: Commit**

```bash
git add components/layout components/analytics lib/analytics.ts app/layout.tsx tests/unit/mobile-menu.test.tsx
git commit -m "feat: add accessible site navigation"
```

## Task 5: Implement the home narrative and Bastardos case study

**Files:**
- Create: `components/home/Hero.tsx`
- Create: `components/home/Transformations.tsx`
- Create: `components/home/Services.tsx`
- Create: `components/home/Process.tsx`
- Create: `components/home/Support.tsx`
- Create: `components/home/Team.tsx`
- Create: `components/home/home.module.css`
- Create: `components/case-study/BastardosCase.tsx`
- Create: `components/case-study/case-study.module.css`
- Modify: `app/page.tsx`
- Test: `tests/unit/home.test.tsx`

**Interfaces:**
- Produces: semantic home section IDs `soluciones`, `caso-bastardos`, `proceso`, `nosotros`, `contacto`.
- Consumes: approved site constants and image paths from earlier tasks.

- [ ] **Step 1: Write a failing home-content test**

```tsx
import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import Home from "@/app/page";

it("presents the approved transformation story and real case", () => {
  render(<Home />);
  expect(screen.getByRole("heading", { level: 1, name: "Transformamos la forma en que gestionás tu negocio." })).toBeInTheDocument();
  expect(screen.getByText(/WhatsApp, Excel y cuadernos/i)).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: /Bastardos/i })).toBeInTheDocument();
  expect(screen.getByText(/Co-founder & Full-stack Developer/i)).toBeInTheDocument();
});
```

- [ ] **Step 2: Run the test and confirm the content failure**

Run: `pnpm test -- tests/unit/home.test.tsx`

Expected: FAIL because the approved home sections are absent.

- [ ] **Step 3: Implement Hero and Transformations**

Use the exact approved H1 and paragraph from the design spec. Link `Contanos tu idea` to `#contacto` and `Ver soluciones` to `#soluciones`. Render the four before/after transformations as semantic list items, not decorative text baked into images.

- [ ] **Step 4: Implement Services, Process, and Support**

Make Sistemas de gestión visually primary. Link each service to its unique route. Render the exact five process steps. Use `Tu software sigue creciendo con tu negocio.` as the Support heading and explain maintenance, infrastructure, support, and evolution without promising round-the-clock availability.

- [ ] **Step 5: Implement the Bastardos case**

Use `next/image` with descriptive alt text and explicit responsive `sizes`. State that the private system centralizes sales, income, expenses, stock, clients, services, and reports. Label screenshots as product views. Do not link `bastardos.com.ar` as portfolio work and do not state percentage improvements.

- [ ] **Step 6: Implement Team**

Render both founders with identical roles and tracked LinkedIn links. Keep the section text-only; do not add portraits or fabricated biographies.

- [ ] **Step 7: Compose the home page and add unique metadata**

Order sections exactly as approved: Hero, Transformations, Services, Bastardos, Process, Support, Team, followed by an empty `<div id="contacto" />` anchor that Task 7 replaces with the complete contact section. Use `buildMetadata()` with a concise title targeting software development in Villa Carlos Paz without keyword stuffing.

- [ ] **Step 8: Implement responsive and reduced-motion styling**

Use CSS Grid for service cards and screenshot composition, collapse to one column below `48rem`, preserve reading order, and animate only opacity/transform when motion is allowed.

- [ ] **Step 9: Run test, lint, and build**

Run: `pnpm test -- tests/unit/home.test.tsx && pnpm lint && pnpm build`

Expected: all commands exit `0`; Next image validation reports no missing dimensions.

- [ ] **Step 10: Commit**

```bash
git add app/page.tsx components/home components/case-study tests/unit/home.test.tsx
git commit -m "feat: build conversion-focused home page"
```

## Task 6: Implement unique service content and four SEO routes

**Files:**
- Create: `content/services.ts`
- Create: `components/service/ServicePage.tsx`
- Create: `components/service/service-page.module.css`
- Create: `app/paginas-web-carlos-paz/page.tsx`
- Create: `app/sistemas-de-gestion/page.tsx`
- Create: `app/automatizacion-de-procesos/page.tsx`
- Create: `app/integraciones/page.tsx`
- Test: `tests/unit/services.test.ts`

**Interfaces:**
- Produces: `ServiceSlug` union and `servicePages: Record<ServiceSlug, ServicePageContent>`.
- Produces: `ServicePage({ service }: { service: ServicePageContent })`.
- `ServicePageContent` fields: `slug`, `eyebrow`, `title`, `description`, `problems`, `solutions`, `examples`, `processSummary`, `cta`.

- [ ] **Step 1: Write failing uniqueness and local-intent tests**

```ts
import { describe, expect, it } from "vitest";
import { servicePages } from "@/content/services";

describe("service content", () => {
  it("contains four unique titles and descriptions", () => {
    const pages = Object.values(servicePages);
    expect(new Set(pages.map((page) => page.title)).size).toBe(4);
    expect(new Set(pages.map((page) => page.description)).size).toBe(4);
  });

  it("uses Carlos Paz naturally on the web service page", () => {
    const page = servicePages["paginas-web-carlos-paz"];
    expect(`${page.title} ${page.description}`).toMatch(/Carlos Paz/i);
  });
});
```

- [ ] **Step 2: Run tests and confirm failure**

Run: `pnpm test -- tests/unit/services.test.ts`

Expected: FAIL because the typed content module does not exist.

- [ ] **Step 3: Write complete, distinct content for each service**

For each service, provide at least three specific problems, four solution examples, three project examples, a short process summary, and a CTA. Use plain Spanish. The web page must address commercial sites, catalogs, e-commerce, performance, mobile use, and Villa Carlos Paz. The other pages should mention location only where natural, not in every heading.

- [ ] **Step 4: Implement the shared ServicePage component**

Render one H1, semantic sections for problems, capabilities, examples, process, and CTA. Include internal links to the other three services and `/#contacto`. Keep all core copy server-rendered.

- [ ] **Step 5: Create each route with unique metadata**

Each `page.tsx` selects one exact content object and calls `buildMetadata()` using that page's title, description, and path. Do not create a catch-all dynamic route; explicit routes keep metadata and future customization obvious.

- [ ] **Step 6: Run tests, lint, and build**

Run: `pnpm test -- tests/unit/services.test.ts tests/unit/metadata.test.ts && pnpm lint && pnpm build`

Expected: all commands exit `0`; build output lists all four static service routes.

- [ ] **Step 7: Commit**

```bash
git add content/services.ts components/service app/paginas-web-carlos-paz app/sistemas-de-gestion app/automatizacion-de-procesos app/integraciones tests/unit/services.test.ts
git commit -m "feat: add SEO service pages"
```

## Task 7: Implement the accessible Web3Forms contact flow

**Files:**
- Create: `components/contact/contact-schema.ts`
- Create: `components/contact/ContactForm.tsx`
- Create: `components/contact/ContactSection.tsx`
- Create: `components/contact/contact.module.css`
- Modify: `app/page.tsx`
- Test: `tests/unit/contact-schema.test.ts`
- Test: `tests/unit/contact-form.test.tsx`

**Interfaces:**
- Produces: `ContactFields = { name: string; contact: string; problem: string; botcheck: string }`.
- Produces: `validateContact(fields: ContactFields): Record<keyof Omit<ContactFields, "botcheck">, string>` with empty strings for valid fields.
- Produces: `buildWeb3FormsPayload(fields: ContactFields, accessKey: string): FormData`.

- [ ] **Step 1: Write failing pure validation tests**

```ts
import { expect, it } from "vitest";
import { validateContact } from "@/components/contact/contact-schema";

it("requires name, a contact method, and a meaningful problem", () => {
  const errors = validateContact({ name: "", contact: "x", problem: "corto", botcheck: "" });
  expect(errors.name).toMatch(/nombre/i);
  expect(errors.contact).toMatch(/email o teléfono/i);
  expect(errors.problem).toMatch(/contanos un poco más/i);
});

it("accepts an email or Argentine phone number", () => {
  expect(validateContact({ name: "Ana", contact: "ana@example.com", problem: "Necesito centralizar ventas y stock.", botcheck: "" }).contact).toBe("");
  expect(validateContact({ name: "Ana", contact: "+54 9 3541 123456", problem: "Necesito automatizar el seguimiento de clientes.", botcheck: "" }).contact).toBe("");
});
```

- [ ] **Step 2: Run tests and confirm failure**

Run: `pnpm test -- tests/unit/contact-schema.test.ts`

Expected: FAIL because the validation module does not exist.

- [ ] **Step 3: Implement validation and payload creation**

Trim all visible fields. Require name length at least 2, accept either a conventional email shape or a phone with 8–15 digits after punctuation is removed, and require problem length at least 20. Include Web3Forms fields `access_key`, `subject` = `Nueva consulta desde Sierras Techlab`, `from_name` = contact name, `email_o_telefono`, `mensaje`, and `botcheck`.

- [ ] **Step 4: Write failing UI tests for error retention and success reset**

Mock `fetch`. First return `{ ok: false }` and assert the entered problem remains plus an alert is shown. Then return `{ ok: true, json: async () => ({ success: true }) }`, submit valid data, assert a success status appears, fields reset, and the `form_success` analytics event is called.

- [ ] **Step 5: Implement `ContactForm` as a small client component**

Use controlled fields, `aria-invalid`, `aria-describedby`, inline field errors, `role="status"` for success, `role="alert"` for submission error, and a disabled `Enviando…` state. POST to `https://api.web3forms.com/submit`. Reject a filled honeypot locally. Preserve data after network/API failure. Show a configuration-safe error if the access key is absent.

- [ ] **Step 6: Implement `ContactSection` and replace the temporary contact anchor**

Use heading `Contanos tu idea o problema`, render the form, email, and both WhatsApp options. Ensure neither phone appears primary. Track alternative-channel clicks.

- [ ] **Step 7: Run contact tests, lint, and build**

Run: `pnpm test -- tests/unit/contact-schema.test.ts tests/unit/contact-form.test.tsx && pnpm lint && pnpm build`

Expected: all commands exit `0` without a real Web3Forms key.

- [ ] **Step 8: Commit**

```bash
git add components/contact app/page.tsx tests/unit/contact-schema.test.ts tests/unit/contact-form.test.tsx
git commit -m "feat: add Web3Forms contact flow"
```

## Task 8: Add 404 recovery and end-to-end coverage

**Files:**
- Create: `app/not-found.tsx`
- Create: `tests/e2e/site.spec.ts`
- Modify: `playwright.config.ts`

**Interfaces:**
- Consumes: the five public routes, menu accessible names, contact field labels, and home section IDs established earlier.
- Produces: a browser-level release smoke suite for desktop and mobile Chromium.

- [ ] **Step 1: Write failing cross-route browser tests**

```ts
import { expect, test } from "@playwright/test";

const routes = ["/", "/paginas-web-carlos-paz", "/sistemas-de-gestion", "/automatizacion-de-procesos", "/integraciones"];

for (const route of routes) {
  test(`${route} has one visible h1 and a contact CTA`, async ({ page }) => {
    await page.goto(route);
    await expect(page.locator("h1:visible")).toHaveCount(1);
    await expect(page.getByRole("link", { name: "Contanos tu idea" }).first()).toBeVisible();
  });
}

test("home contact validation is usable", async ({ page }) => {
  await page.goto("/#contacto");
  await page.getByRole("button", { name: "Enviar consulta" }).click();
  await expect(page.getByText(/ingresá tu nombre/i)).toBeVisible();
});

test("unknown routes recover to the site", async ({ page }) => {
  await page.goto("/ruta-inexistente");
  await expect(page.getByRole("heading", { name: /no encontramos esta página/i })).toBeVisible();
  await expect(page.getByRole("link", { name: /volver al inicio/i })).toBeVisible();
});
```

- [ ] **Step 2: Run the suite and confirm the 404 test fails**

Run: `pnpm test:e2e -- --project=desktop-chromium`

Expected: service and home tests pass; branded 404 assertion fails.

- [ ] **Step 3: Implement the branded 404**

Add a concise heading, explanation, `Volver al inicio` link, and `Contanos tu idea` link. Use root layout styles and no client JavaScript.

- [ ] **Step 4: Add mobile navigation and horizontal-overflow assertions**

On the mobile project, open the menu, navigate to Sistemas de gestión, assert the new URL, and assert `document.documentElement.scrollWidth <= document.documentElement.clientWidth` on every route.

- [ ] **Step 5: Run the full automated suite**

Run: `pnpm test && pnpm test:e2e && pnpm lint && pnpm build`

Expected: all commands exit `0` for desktop and mobile projects.

- [ ] **Step 6: Commit**

```bash
git add app/not-found.tsx tests/e2e/site.spec.ts playwright.config.ts
git commit -m "test: cover public website journeys"
```

## Task 9: Perform release verification and Vercel handoff

**Files:**
- Create: `README.md`
- Create: `docs/release/seo-launch-checklist.md`
- Modify: `.env.example` only if the verified environment contract differs

**Interfaces:**
- Produces: exact local setup, test, Vercel environment, domain, Web3Forms, analytics, Search Console, and Google Business Profile handoff instructions.

- [ ] **Step 1: Write the project README**

Document prerequisites, `pnpm install`, `.env.local` creation from `.env.example`, `pnpm dev`, all quality commands, public routes, asset locations, and the rule that secrets stay out of Git. State that the Bastardos website itself is not a Sierras Techlab deliverable.

- [ ] **Step 2: Write the SEO launch checklist**

Include exact checkboxes for: production canonical URL, domain redirect policy, HTTPS, sitemap fetch, robots fetch, Rich Results validation, Search Console property verification, sitemap submission, indexing inspection for all five routes, Vercel Analytics receipt, Web3Forms production submission, Google Business Profile eligibility/verification, consistent contact data, initial photos, and a process for requesting genuine reviews without incentives.

- [ ] **Step 3: Run repository verification from a clean dependency state**

Run:

```bash
pnpm install --frozen-lockfile
pnpm test
pnpm lint
pnpm build
pnpm test:e2e
git diff --check
```

Expected: every command exits `0`; `git diff --check` prints no errors.

- [ ] **Step 4: Run manual accessibility and responsive checks**

Verify at widths 320, 375, 768, 1024, and 1440 pixels: no horizontal scrolling; visible focus; skip link; menu Escape behavior; sensible heading order; readable screenshots; reduced-motion behavior; form errors announced; both WhatsApp choices equally visible.

- [ ] **Step 5: Run manual SEO and production-service checks on the Vercel preview**

Inspect rendered HTML for title, description, canonical, one H1, internal links, JSON-LD, image alt text, sitemap, and robots. Submit one real test message through Web3Forms and confirm receipt at `contacto@sierrastechlab.com`; do not commit the access key or received personal data.

- [ ] **Step 6: Commit documentation and any verified corrections**

```bash
git add README.md docs/release .env.example
git commit -m "docs: add launch and SEO handoff"
```

- [ ] **Step 7: Record the final evidence**

In the implementation handoff, report the exact commands run, exit status, Vercel preview/production URL, Web3Forms receipt result, and any launch checklist items that require the owners' Google account access. Do not claim Search ranking or indexing before Search Console confirms it.
