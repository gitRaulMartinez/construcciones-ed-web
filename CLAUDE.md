# Construcciones ED — sitio web

Landing page en Astro 7 (estática) para Construcciones ED, del Maestro Mayor de Obras Esteban Durán (Orán, Salta). Textos en español de Argentina, con voseo ("Contanos", "Conocé").

## Comandos

- `npm run dev`: servidor de desarrollo en http://127.0.0.1:4321
- `npm run build`: build de producción en `dist/`
- Despliegue: Netlify (`netlify.toml`), dominio `edplanos.com.ar` (definido en `site` de `astro.config.mjs`).
- Alternativa: Dokploy, Application con Build Type "Dockerfile" (Node compila, nginx sirve `dist/` en el puerto 80; `nginx.conf` con gzip y caché de `/_astro/`). `.dockerignore` es una lista blanca: si se agrega una carpeta necesaria para el build, sumarla ahí.

## Estructura

- `src/pages/index.astro`: solo arma las secciones.
- `src/pages/sitemap.xml.ts` y `robots.txt.ts`: usan el dominio de `site`. Si se agrega una página, sumarla en `paths` del sitemap.
- `src/layouts/BaseLayout.astro`: head, SEO, JSON-LD, Header, Footer, WhatsAppFab y CSS global.
- `src/components/sections/`: Hero, Services (especialidades y tarjetas), Permits (trámites y colegas), Work, Professional, Contact (formulario que abre WhatsApp), Closing. Cada una con su `<style>` scoped y sus media queries.
- `src/components/ui/`: Button, Eyebrow, SectionHead, Carousel (imágenes de la portada), Card (tarjeta de servicio), ServiceVisual, Cota (línea de cota decorativa), SideCota (cota vertical en el margen de una sección), NorthSymbol (norte de plano), PlanBackdrop (planta suave de fondo), Icon (SVG).
- `src/components/layout/`: Header, Footer, WhatsAppFab.
- `src/data/`: `site.ts` (teléfono, `waLink()`, matrícula, zona), `specialties.ts`, `services.ts`, `steps.ts`, `gallery.ts` (imágenes ilustrativas del cliente), `plans.ts` (imports de los planos).
- `src/styles/`: `tokens.css` (variables), `base.css` (global y compartido), `motion.css` (animaciones).
- `src/scripts/reveal.ts`: animaciones al hacer scroll.

## Convenciones

- Datos del negocio siempre desde `src/data/site.ts`, nunca escritos a mano.
- Colores y medidas desde variables de `tokens.css`, sin hex sueltos. Marca azul y naranja (la del logo): el naranja `--color-accent` va en fondos, líneas y texto sobre azul; como texto sobre fondo claro se usa `--color-accent-text`. Los botones llevan letra blanca de 19px en negrita o más sobre `--color-accent-button`. Las secciones azules llevan la clase `on-dark`.
- `scopedStyleStrategy: 'where'`: los selectores scoped mantienen su especificidad.
- La raíz de un componente hijo recibe la clase de scope del padre: `.x > p` también alcanza al `<p>` raíz de Eyebrow. Usar `:not(.eyebrow)` o `:global()` a propósito.
- Planos: se importan en `src/data/plans.ts` y se muestran con `<img>` (SVG) o `<Image>` de astro:assets (fotos). El logo y el QR están en `src/assets/brand/`; en `public/` quedan `favicon.png` y `apple-touch-icon.png` (el logo sobre blanco), `compartir.png` y `ed-brand.webp` (logo para Google).
- Animaciones con soporte para `prefers-reduced-motion`; foco visible; áreas táctiles de 44px o más.
- No inventar datos del negocio (servicios, entregables, plazos, precios): marcarlos para que el cliente los confirme.

## Privacidad

- `archives/` tiene documentos personales (CV, credenciales, certificados de terceros). No leerlos ni publicarlos; está en `.gitignore`.
- No hacer commits ni push sin pedido explícito.
