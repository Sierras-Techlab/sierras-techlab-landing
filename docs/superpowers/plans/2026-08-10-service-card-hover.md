# Service Card Hover Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a subtle, accessible hover response to homepage service cards.

**Architecture:** Use a semantic CSS hook on the existing services grid and CSS media queries for precise pointing devices and reduced-motion preferences. No dependency or component extraction is needed.

**Tech Stack:** Next.js, TypeScript, CSS, Vitest, Testing Library

## Global Constraints

- Modify only the service-card interaction.
- Use a 4px upward movement and a 250ms transition.
- Do not add hover behavior for touch layouts.
- Disable motion when `prefers-reduced-motion: reduce` is active.

---

### Task 1: Service card hover

**Files:**
- Modify: `app/page.tsx`
- Modify: `app/globals.css`
- Test: `tests/unit/home.test.tsx`

**Interfaces:**
- Consumes: the existing `.services-grid` and `.service-card` markup.
- Produces: the `.has-card-hover` styling hook.

- [ ] **Step 1: Write the failing test**

Add an assertion that the services grid has the `has-card-hover` class.

- [ ] **Step 2: Run the focused test to verify it fails**

Run `npm test -- tests/unit/home.test.tsx` and confirm the class assertion fails.

- [ ] **Step 3: Implement the minimal interaction**

Add `has-card-hover` to the services grid and define the pointer and reduced-motion CSS rules described in the design.

- [ ] **Step 4: Verify the change**

Run `npm test`, `npm run lint`, `npm run build`, and `git diff --check`; all must pass.

- [ ] **Step 5: Commit**

Commit the tested implementation as `feat: add service card hover`.
