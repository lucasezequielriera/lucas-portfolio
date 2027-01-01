# Informe QA — 2027-01-01

Rama: `qa/auditoria-2027-01-01` (no tocada `master`)

## Resumen ejecutivo

26 hallazgos de la auditoría de 4 áreas (funcional, marketing, calidad de código, diseño), arreglados uno por uno, cada uno probado (typecheck + build + tests + verificación visual/funcional en navegador cuando aplicaba) antes de pasar al siguiente. 24 commits en la rama. 0 pendientes, 0 sin aplicar.

La verificación final combinada (lint + build + suite completa de tests) corre limpia sobre toda la rama.

## Arreglado y verificado

### Funcional / accesibilidad
- 404 real para rutas sin coincidencia (`/herramientas`, slugs inválidos a nivel de locale); el caso de slug inválido dentro de una ruta dinámica (`/proyectos/[slug]` con slug que no existe) sigue devolviendo HTTP 200 en vez de 404 — es un problema más profundo de Next 16 + streaming, documentado como no resuelto, no oculto.
- El selector de idioma mantenía la ruta actual en vez de mandar siempre a home.
- Doble-envío bloqueado en el formulario de contacto.
- Pantallas de error (`error.tsx`) traducidas a los 3 idiomas.
- Errores del servidor del formulario de contacto traducidos (antes mostraban texto en inglés crudo).
- Foco de teclado: el drawer de contacto ahora atrapa el Tab, mueve el foco al abrir y lo devuelve al cerrar.
- Contraste WCAG AA: 35 instancias de texto chico en `text-white/25` a `/45` subidas a `/50` (con 3 excepciones justificadas: el headline de la home en texto grande, separadores decorativos "/", un ícono junto a una etiqueta ya opaca).
- Áreas de toque: los tabs de `Segmented` y el selector ES/EN/FR pasaron de ~22-25px a un piso de 36px.
- `prefers-reduced-motion`: el drawer de contacto, el indicador activo del dock, `Segmented` y el cambio de tab en el caso de estudio ahora respetan la preferencia (antes solo dos componentes lo hacían).
- Artículos del blog: dejaron de vivir en un panel con scroll propio encerrado en el viewport; ahora scrollean con la página, con mejor ancho de línea y tamaño de letra.

### Calidad de código
- Tipo `years: number` sin uso real en `meta.description`/`ogDescription`/`hero.pitch` corregido, más el test roto que dependía del comportamiento viejo.
- 4 alias redundantes de `lib/colors.ts` (`colorMap`, `iconColors`, `colorStyles`, `colorConfig`) reducidos a uno solo.
- Búsqueda repetida de `landingEntries` por id centralizada en `getLandingById`.
- Comentario desactualizado ("six panels") en `projects-gallery.tsx`.
- Mapa de rate-limiting en memoria: ahora barre entradas vencidas en vez de crecer para siempre.
- Fuente Geist Sans eliminada (se cargaba pero nunca se aplicaba a nada visible).
- Import sin usar (`Locale`) limpiado en la verificación final de lint.

### Diseño
- Max-width agregado a bullets y FAQ de las páginas de servicio (antes el texto corría el ancho completo de la tarjeta).
- Paso responsive intermedio (`md:text-6xl`) agregado al título de la home para la franja de tablet (768-1023px).

### Marketing / conversión
- CTA primario de la home cambiado de "Ver proyectos" a "Escríbeme" — para un sitio de servicios, la acción que genera negocio es contactar, no mirar el portfolio.
- Ícono de Contacto en el dock destacado visualmente (antes era indistinguible de los íconos de navegación).
- Instagram sacado del panel de contacto (no es un canal real de consultas); WhatsApp destacado como canal preferido.
- CTA de servicio relacionado agregado al final de cada artículo del blog.
- Medición de clics (Vercel Analytics `track()`) en los 3 canales de contacto reales: WhatsApp, Calendly, formulario.
- Cada proyecto marcado como "Cliente" o "Producto propio" — clasificación confirmada con Lucas directamente, no inferida, para no representar mal relaciones reales con clientes.

## No se pudo aplicar

- Ninguno. Los 26 hallazgos se arreglaron.

## Pendiente de tu decisión

- Ninguno pendiente de decisión inmediata. Dos notas abiertas, ya documentadas en el código y en la memoria del proyecto:
  1. El bug de `/proyectos/[slug]` con slug inválido devolviendo HTTP 200 en vez de 404 — necesita una investigación más profunda de Next.js 16 / React 19 (posible upgrade de versión o cambio arquitectónico en cómo el layout raíz detecta el locale).
  2. El locale francés no tiene su propia traducción de `articleView` (hereda del inglés por el spread `{...en}` en `const fr`) — preexistente, no introducido en esta rama, fuera del alcance de esta auditoría.

## Cómo seguir

La rama `qa/auditoria-2027-01-01` está lista para revisar y mergear a `master` cuando quieras — no se tocó `master` en ningún momento de esta auditoría.
