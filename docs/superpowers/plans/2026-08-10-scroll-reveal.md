# Scroll Reveal Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Añadir animaciones de aparición sutiles y accesibles a la homepage.

**Architecture:** Un componente cliente `Reveal` envolverá contenido existente y utilizará un único `IntersectionObserver` por instancia para activar una clase al entrar en pantalla. CSS global definirá las transiciones y variantes sin dependencias externas.

**Tech Stack:** Next.js, React, TypeScript, CSS, Vitest y React Testing Library.

## Global Constraints

- Usar npm; no añadir dependencias.
- Animar solo `opacity` y `transform` durante `500–650ms`.
- Desplazamiento general de `16px`; escalonado de `70ms`.
- Cada elemento se revela una sola vez.
- Respetar `prefers-reduced-motion` y mantener el contenido visible si JavaScript falla.

---

### Task 1: Implementar el sistema de revelado y aplicarlo a la homepage

**Files:**
- Create: `components/motion/Reveal.tsx`
- Modify: `app/page.tsx`
- Modify: `app/globals.css`
- Test: `tests/unit/reveal.test.tsx`

**Interfaces:**
- Produce: `Reveal({ children, className?, delay?, direction? })`.
- `direction` acepta `"up"`, `"left"` o `"right"`; el valor inicial es `"up"`.
- `delay` es un número de milisegundos utilizado como variable CSS `--reveal-delay`.

- [ ] **Step 1: Escribir la prueba que falla**

```tsx
it("revela el contenido una sola vez al intersectar", () => {
  render(<Reveal><p>Contenido</p></Reveal>);
  expect(screen.getByText("Contenido").parentElement).not.toHaveClass("is-revealed");
  intersect(true);
  expect(screen.getByText("Contenido").parentElement).toHaveClass("is-revealed");
  expect(unobserve).toHaveBeenCalledTimes(1);
});
```

- [ ] **Step 2: Ejecutar la prueba y confirmar el fallo**

Run: `npm test -- tests/unit/reveal.test.tsx`

Expected: FAIL porque `components/motion/Reveal.tsx` todavía no existe.

- [ ] **Step 3: Implementar el componente mínimo**

```tsx
export function Reveal({ children, className = "", delay = 0, direction = "up" }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element || !("IntersectionObserver" in window)) return;
    element.classList.add("reveal-ready");
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        element.classList.add("is-revealed");
        observer.unobserve(element);
      }
    }, { threshold: 0.15 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return <div ref={ref} className={`reveal reveal-${direction} ${className}`} style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}>{children}</div>;
}
```

- [ ] **Step 4: Añadir estilos y aplicar envoltorios**

```css
.reveal.reveal-ready { opacity: 0; transition: opacity 600ms ease, transform 600ms ease; transition-delay: var(--reveal-delay, 0ms); }
.reveal-up.reveal-ready { transform: translateY(16px); }
.reveal-left.reveal-ready { transform: translateX(-16px); }
.reveal-right.reveal-ready { transform: translateX(16px); }
.reveal.is-revealed { opacity: 1; transform: translate3d(0, 0, 0); }
```

Envolver títulos y bloques principales; usar retrasos `0`, `70`, `140` y `210` en servicios, proceso y equipo. Aplicar `left` y `right` a las capturas de Bastardos. En `prefers-reduced-motion`, forzar opacidad y transformación finales sin transición.

- [ ] **Step 5: Verificar**

Run: `npm test && npm run lint && npm run build`

Expected: todas las pruebas, lint y build finalizan con código `0`.

- [ ] **Step 6: Commit**

```bash
git add components/motion/Reveal.tsx app/page.tsx app/globals.css tests/unit/reveal.test.tsx
git commit -m "feat: add subtle scroll reveal animations"
```
