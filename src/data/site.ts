// Datos del negocio: se editan acá y se usan en toda la página.

const WHATSAPP_NUMBER = '5493878778684';

export const site = {
  name: 'Construcciones ED',
  tagline: 'Diseño técnico y relevamientos',
  title: 'Planos y Maestro Mayor de Obras en Orán | Construcciones ED',
  description:
    'Planos municipales, regularización de obras, relevamientos, ampliaciones y dirección de obra en Orán y Salta. Esteban Durán, MMO MP 647. Presupuesto sin cargo.',
  /** Imagen que se ve al compartir el enlace (public/, 1200 × 630). */
  shareImage: {
    src: '/compartir.png',
    alt: 'Construcciones ED: planos, regularización de obras y relevamientos en Orán y Salta',
  },
  professional: {
    fullName: 'Esteban Ezequiel Durán',
    shortName: 'Esteban Durán',
    title: 'Maestro Mayor de Obras',
    titleShort: 'MMO',
    license: 'MP 647',
  },
  /** Colegas con los que trabaja según el proyecto (no es un equipo fijo). Sin nombres ni fotos por ahora. */
  colleagues: [
    { count: 1, role: 'Ingeniero civil', icon: 'helmet' },
    { count: 2, role: 'Maestros Mayores de Obras', icon: 'compass' },
  ],
  location: {
    city: 'Orán',
    region: 'Salta',
    country: 'AR',
    label: 'Orán, Salta',
    area: 'Orán y Salta, Argentina',
  },
  phone: {
    label: '387 877 8684',
    href: 'tel:+5493878778684',
    international: '+54 9 387 877-8684',
  },
  /** Contacto secundario (el principal es WhatsApp). La página muestra el primero. */
  emails: ['estebanduran.pin@gmail.com', 'estebanezduran@gmail.com'],
} as const;

/** Enlace a WhatsApp con un mensaje ya escrito. */
export const waLink = (message = 'Hola Esteban, quisiera consultar por un presupuesto.') =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

/** Enlace mailto con asunto ya escrito. */
export const mailLink = (email: string, subject = 'Consulta desde la web') =>
  `mailto:${email}?subject=${encodeURIComponent(subject)}`;
