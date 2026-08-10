# Featured Service Card Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rediseñar la tarjeta destacada de Sistemas de gestión para reducir el peso del verde plano y mejorar el equilibrio de la sección.

**Architecture:** Se mantiene la grilla y el contenido actuales. La primera tarjeta reutiliza el isotipo SVG existente como elemento decorativo y recibe una variante visual exclusivamente mediante clases y CSS.

**Tech Stack:** Next.js, React, TypeScript y CSS.

## Global Constraints

- Usar npm; no añadir dependencias.
- Conservar el contenido, orden y comportamiento responsive.
- Reutilizar `/brand/sierras-techlab-mark-green.svg`.
- Mantener contraste legible y el scroll reveal existente.

---

### Task 1: Rediseñar la tarjeta destacada

**Files:**
- Modify: `app/page.tsx`
- Modify: `app/globals.css`
- Test: `tests/unit/home.test.tsx`

**Interfaces:**
- La primera `.service-card.featured` incluirá un elemento `.featured-mark` decorativo con imagen de alt vacío.
- Las demás tarjetas no cambian estructura ni estilos.

- [ ] **Step 1: Ampliar la prueba de estructura**

```tsx
expect(screen.getByTestId("featured-service")).toHaveClass("featured");
expect(screen.getByTestId("featured-service").querySelector(".featured-mark")).toBeInTheDocument();
```

- [ ] **Step 2: Ejecutar la prueba y confirmar el fallo**

Run: `npm test -- tests/unit/home.test.tsx`

Expected: FAIL porque la tarjeta aún no tiene `data-testid="featured-service"` ni `.featured-mark`.

- [ ] **Step 3: Añadir el isotipo decorativo**

```tsx
{index === 0 && (
  <span className="featured-mark" aria-hidden="true">
    <Image src="/brand/sierras-techlab-mark-green.svg" alt="" width={420} height={420} />
  </span>
)}
```

Añadir `data-testid={index === 0 ? "featured-service" : undefined}` al artículo.

- [ ] **Step 4: Sustituir el verde pleno por el tratamiento oscuro**

Aplicar fondo `#101820`, gradientes verdes de baja opacidad, borde `rgba(34, 197, 94, .32)`, texto blanco/gris y acentos verdes. Posicionar `.featured-mark` en la mitad superior con baja opacidad; subir el bloque de contenido y reducir la altura destacada a `40rem`. En móvil usar `26rem` y un isotipo menor.

- [ ] **Step 5: Verificar**

Run: `npm test && npm run lint && npm run build`

Expected: pruebas, lint y build finalizan con código `0`.

- [ ] **Step 6: Commit**

```bash
git add app/page.tsx app/globals.css tests/unit/home.test.tsx
git commit -m "feat: refine featured service card"
```
