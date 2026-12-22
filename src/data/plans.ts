import type { ImageMetadata } from 'astro';
import municipal from '../assets/plans/servicios/municipal.svg?url';
import regularizacion from '../assets/plans/servicios/regularizacion.svg?url';
import obraNueva from '../assets/plans/servicios/obra-nueva.svg?url';
import ampliacion from '../assets/plans/servicios/ampliacion.svg?url';
import relevamiento from '../assets/plans/servicios/relevamiento.svg?url';
import direccionDeObra from '../assets/photos/direccion-de-obra.webp';

/**
 * Dibujo del cierre: fachada extraída del PDF vectorial de un proyecto real
 * con tools/plano-a-svg.py. El SVG está en src/assets/plans/fachada-vivienda.svg.
 */
export const closingDrawing = {
  alt: 'Fachada de una vivienda de tres plantas con balcón, cochera y ladrillo visto, dibujada por Construcciones ED',
};

/**
 * Dibujos de "Nuestra forma de trabajar": corte y planta del mismo proyecto real,
 * por capas (como la fachada del cierre) para que se dibujen al aparecer.
 * La planta está girada para quedar alineada debajo del corte.
 * Los SVG están en src/assets/plans/trabajo-corte.svg y trabajo-planta.svg.
 */
export const workDrawings = {
  corte: {
    alt: 'Corte longitudinal de una vivienda: planta baja con muro de ladrillo visto y planta alta con los muros nuevos en naranja, bajo techos inclinados',
  },
  planta: {
    alt: 'Planta baja de la misma vivienda: dormitorios, cocina, living, escalera y cochera para dos autos',
  },
};

/**
 * Imagen de cada servicio: recorte de un plano real (SVG sacado con
 * `tools/plano-a-svg.py ... --simple`, con los colores de la marca adentro)
 * o una foto de obra (ImageMetadata, se optimiza con astro:assets).
 */
export interface ServicePlan {
  /** Rótulo corto que se ve sobre la imagen. */
  label: string;
  src: string | ImageMetadata;
  alt: string;
}

export const servicePlans = {
  municipal: {
    label: 'Planta alta',
    src: municipal,
    alt: 'Planta de una vivienda con los muros a construir marcados en naranja, como se presenta al municipio',
  },
  regularizacion: {
    label: 'Planta baja',
    src: regularizacion,
    alt: 'Planta de una construcción existente con sus ambientes y medidas',
  },
  obraNueva: {
    label: 'Corte',
    src: obraNueva,
    alt: 'Corte de una vivienda de tres plantas con cochera, escalera y techo inclinado',
  },
  ampliacion: {
    label: 'Ampliación',
    src: ampliacion,
    alt: 'Planta de una ampliación con los muros nuevos en naranja',
  },
  relevamiento: {
    label: 'Relevamiento',
    src: relevamiento,
    alt: 'Planta relevada con cotas, ambientes y equipamiento',
  },
  direccion: {
    label: 'En obra',
    src: direccionDeObra,
    alt: 'Profesional con chaleco revisando un plano junto a un obrero, en una obra con muros de ladrillo',
  },
} satisfies Record<string, ServicePlan>;

/** Fondo de la portada, a la izquierda: una planta real en blanco muy suave. */
export const heroBackdrop = relevamiento;

/** Fondo de los trámites, a la derecha: planta de una ampliación. */
export const permitsBackdrop = ampliacion;

/** Fondo de "Sobre mí", a la derecha: planta de una construcción relevada. */
export const professionalBackdrop = relevamiento;

/** Fondo del cierre, arriba a la derecha: una planta como las que se presentan al municipio. */
export const closingBackdrop = municipal;

/** Fondo de "Nuestra forma de trabajar", a la izquierda, en tinta muy suave. */
export const workBackdrop = relevamiento;

export type ServicePlanKey = keyof typeof servicePlans;

