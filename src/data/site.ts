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
  /** Especialidades que se destacan en la cinta de arriba de la portada (pedido del cliente). */
  specialties: ['Arquitectura', 'Estructura', 'Instalación eléctrica'],
  /** Colegas con los que trabaja según el proyecto (no es un equipo fijo). */
  colleagues: [
    { title: 'Esteban Daniel Yazlle', detail: 'Ingeniero civil', icon: 'helmet' },
    { title: 'Lucía Abdenur Dagum', detail: 'Arquitecta', icon: 'house' },
    { title: 'Juan Andrade', detail: 'Maestro Mayor de Obras', icon: 'compass' },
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
  /** Contacto secundario (el principal es WhatsApp). */
  emails: ['estebanduran.pin@gmail.com', 'estebanezduran@gmail.com'],
} as const;

/** Enlace a WhatsApp con un mensaje ya escrito. */
export const waLink = (message = 'Hola Esteban, quisiera consultar por un presupuesto.') =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

/** Enlace mailto con asunto ya escrito. */
export const mailLink = (email: string, subject = 'Consulta desde la web') =>
  `mailto:${email}?subject=${encodeURIComponent(subject)}`;
