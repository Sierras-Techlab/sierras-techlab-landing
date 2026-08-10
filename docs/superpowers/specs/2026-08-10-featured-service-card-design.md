# Tarjeta de servicio destacada — Diseño

Fecha: 2026-08-10

## Objetivo

Mantener “Sistemas de gestión a medida” como servicio principal sin que una superficie verde plana domine la sección o parezca contenido incompleto.

## Diseño aprobado

- Se conserva la composición actual y el mayor tamaño de la primera tarjeta.
- El fondo verde pleno se reemplaza por un fondo oscuro con gradiente radial verde sutil.
- La tarjeta utiliza borde verde translúcido y una sombra interior suave.
- El isotipo de Sierras aparece grande, recortado y con baja opacidad en la zona vacía superior.
- El número, título y etiquetas usan verde como acento; el texto descriptivo mantiene el gris de las demás tarjetas.
- El contenido sube levemente para reducir el vacío sin perder jerarquía.
- En móvil se conserva la misma identidad con una altura menor y el isotipo más pequeño.

## Implementación y verificación

El cambio se limita a `app/page.tsx` y `app/globals.css`, reutilizando el SVG existente. No se agregan dependencias ni cambia el contenido. Se verificarán pruebas, lint, build y el comportamiento responsive existente.
