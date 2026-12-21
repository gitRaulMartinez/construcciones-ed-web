// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  // Dominio definitivo: lo usan la URL canónica, el sitemap, robots.txt y los datos estructurados.
  site: 'https://edplanos.com.ar',
  // Scoped component styles use :where(), so they keep the same specificity
  // as the selectors written in each component.
  scopedStyleStrategy: 'where',
});
