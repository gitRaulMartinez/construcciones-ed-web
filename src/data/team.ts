// Equipo de trabajo: se edita acá y se muestra en la sección "Nuestro equipo".
import type { ImageMetadata } from 'astro';
import type { IconName } from '../components/ui/Icon.astro';
import { site } from './site';
import estebanDuran from '../assets/team/esteban-duran.webp';
import estebanYazlle from '../assets/team/esteban-yazlle.webp';

export interface TeamMember {
  name: string;
  role: string;
  /** Ícono de la profesión: se ve en la tarjeta y ocupa el lugar de la foto si no hay. */
  icon: IconName;
  /** Se ven en la tarjeta mientras no haya foto. */
  initials: string;
  /** Foto en src/assets/team/. Sin foto, la tarjeta muestra las iniciales y el ícono. */
  photo?: ImageMetadata;
  /** Encuadre de la foto (object-position), para centrar la cara. */
  photoPosition?: string;
  /** Matrícula. Se muestran recién cuando están cargadas las de todo el equipo. */
  license?: string;
}

export const team: TeamMember[] = [
  {
    name: site.professional.shortName,
    role: site.professional.title,
    icon: 'compass',
    initials: 'ED',
    photo: estebanDuran,
    photoPosition: '48% 0',
    license: site.professional.license,
  },
  {
    name: 'Esteban Daniel Yazlle',
    role: 'Ingeniero civil',
    icon: 'helmet',
    initials: 'EY',
    photo: estebanYazlle,
    photoPosition: '28% 0',
  },
  // Falta la foto y la matrícula (pedir al cliente)
  { name: 'Lucía Abdenur Dagum', role: 'Arquitecta', icon: 'house', initials: 'LA' },
  { name: 'Juan Andrade', role: 'Maestro Mayor de Obras', icon: 'compass', initials: 'JA' },
];

/** Las matrículas van todas o ninguna: nadie queda destacado por encima del resto. */
export const showLicenses = team.every(({ license }) => license);
