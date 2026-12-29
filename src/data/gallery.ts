import type { ImageMetadata } from 'astro';
import contemporanea from '../assets/photos/casa-contemporanea.webp';
import minimalista from '../assets/photos/casa-minimalista.webp';
import calida from '../assets/photos/casa-calida.webp';
import maquetaVivienda from '../assets/photos/maqueta-vivienda.webp';
import maquetaDetalle from '../assets/photos/maqueta-detalle.webp';

/**
 * Imágenes que envió el cliente. Son ilustrativas, no obras propias:
 * siempre se muestran con esa aclaración.
 */
export interface GalleryImage {
  src: ImageMetadata;
  title: string;
  alt: string;
}

/** Carrusel junto al formulario de contacto, en este orden: maquetas y casas intercaladas. */
export const gallery: GalleryImage[] = [
  { src: maquetaVivienda, title: 'Maqueta de vivienda contemporánea', alt: 'Maqueta de una casa blanca de dos plantas sobre una mesa de trabajo' },
  { src: contemporanea, title: 'Arquitectura contemporánea', alt: 'Casa de dos plantas con frente de piedra clara, madera y grandes ventanales' },
  { src: maquetaDetalle, title: 'Maqueta arquitectónica de detalle', alt: 'Maqueta de una casa de piedra con galería y jardín, junto a planos y una escuadra' },
  { src: minimalista, title: 'Diseño minimalista', alt: 'Casa blanca de dos plantas y líneas rectas, con escalones de piedra en el ingreso' },
  { src: calida, title: 'Materiales y calidez', alt: 'Casa de una planta en ladrillo y piedra, iluminada al atardecer' },
];
