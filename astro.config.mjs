// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  // Scoped component styles use :where(), so they keep the same specificity
  // as the selectors written in each component.
  scopedStyleStrategy: 'where',
});
