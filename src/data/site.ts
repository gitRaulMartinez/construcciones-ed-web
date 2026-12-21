// Datos del negocio: se editan acá y se usan en toda la página.

const WHATSAPP_NUMBER = '5493878778684';

export const site = {
  name: 'Construcciones ED',
  tagline: 'Diseño técnico y relevamientos',
  title: 'Construcciones ED | Planos y proyectos en Salta',
  description:
    'Planos municipales, regularización de obras, relevamientos, ampliaciones y dirección de obra en Orán y Salta. Construcciones ED, Maestro Mayor de Obras Esteban Durán.',
  professional: {
    fullName: 'Esteban Ezequiel Durán',
    shortName: 'Esteban Durán',
    title: 'Maestro Mayor de Obras',
    titleShort: 'MMO',
    license: 'MP 647',
  },
  /** Especialidades que se destacan en la cinta de arriba de la portada (pedido del cliente). */
  specialties: ['Arquitectura', 'Estructura', 'Instalación eléctrica'],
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
