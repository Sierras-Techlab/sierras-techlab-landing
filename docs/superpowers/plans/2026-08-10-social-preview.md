# Social Preview Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Generate a branded Open Graph preview image for Sierras Techlab.

**Architecture:** Add a Next.js metadata image route using `ImageResponse` and the existing SVG brand mark. Extend root metadata with a large-image Twitter card while relying on file-based metadata for the generated image URL.

**Tech Stack:** Next.js 16, TypeScript, React, Vitest

## Global Constraints

- Output must be a 1200 × 630 PNG.
- Reuse the existing Sierras Techlab brand asset.
- Do not alter homepage content or layout.

---

### Task 1: Branded social preview

**Files:**
- Create: `app/opengraph-image.tsx`
- Modify: `app/layout.tsx`
- Create: `tests/unit/opengraph-image.test.tsx`

**Interfaces:**
- Produces: a cached Next.js Open Graph image route and Twitter summary metadata.

- [ ] **Step 1: Write a failing test for the image metadata and response.**
- [ ] **Step 2: Run the focused test and confirm it fails because the route does not exist.**
- [ ] **Step 3: Implement the 1200 × 630 branded image and Twitter card metadata.**
- [ ] **Step 4: Run the focused test, full suite, lint, build, and visual route inspection.**
- [ ] **Step 5: Commit as `feat: add branded social preview`.**
