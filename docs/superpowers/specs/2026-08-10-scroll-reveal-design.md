# Scroll Reveal — Diseño

Fecha: 2026-08-10

## Objetivo

Añadir movimiento sutil al recorrer la homepage sin afectar legibilidad, rendimiento ni accesibilidad.

## Comportamiento

- Las secciones aparecen una sola vez al entrar en el viewport.
- La transición general combina opacidad y un desplazamiento vertical de `16px`.
- Las tarjetas de servicios, pasos del proceso y miembros del equipo usan un escalonado de `70ms`.
- Las dos capturas del caso Bastardos entran suavemente desde lados opuestos.
- Las duraciones estarán entre `500ms` y `650ms`, con una curva de aceleración natural.
- No se utilizará parallax ni movimiento continuo vinculado a la posición del scroll.

## Implementación

Un componente cliente reutilizable observará elementos mediante `IntersectionObserver` y activará una clase al alcanzar aproximadamente un 15% de visibilidad. Después de revelar un elemento dejará de observarlo.

El contenido será visible por defecto. JavaScript añadirá un indicador al documento antes de aplicar el estado oculto inicial, de modo que un fallo o bloqueo de JavaScript no oculte información.

## Accesibilidad y rendimiento

- `prefers-reduced-motion: reduce` desactiva desplazamientos, retrasos y transiciones.
- Solo se animarán `opacity` y `transform`.
- No se añadirá ninguna dependencia externa.
- El observador se desconectará al desmontar el componente.

## Verificación

- Prueba del componente con `IntersectionObserver` simulado.
- Confirmación de que los elementos se revelan una sola vez.
- Confirmación de que el contenido conserva su estructura semántica.
- Ejecución de pruebas, lint y build.
