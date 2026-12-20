import type { ServicePlanKey } from './plans';

export interface Service {
  title: string;
  description: string;
  includes: string[];
  /** Completa el mensaje de WhatsApp: "quisiera consultar por {topic}". */
  topic: string;
  /** Recorte de plano que acompaña al servicio (ver plans.ts). */
  plan: ServicePlanKey;
}

export const services: Service[] = [
  {
    title: 'Planos municipales',
    description: 'Documentación técnica para presentar tu proyecto ante el municipio, con acompañamiento en el trámite.',
    includes: ['Planos para presentación', 'Documentación técnica', 'Acompañamiento en trámites'],
    topic: 'planos municipales',
    plan: 'municipal',
  },
  {
    title: 'Regularización de obras',
    description: '¿Tu construcción no tiene los planos al día? Te asesoramos para documentar lo que ya está hecho.',
    includes: ['Relevamiento de lo construido', 'Planos del estado actual', 'Asesoramiento para regularizar'],
    topic: 'regularización de mi construcción',
    plan: 'regularizacion',
  },
  {
    title: 'Obras nuevas',
    description: 'Diseño de planos para tu casa o proyecto, desde la primera idea hasta la documentación final.',
    includes: ['Plantas', 'Cortes y fachadas', 'Planta de techos'],
    topic: 'planos para una obra nueva',
    plan: 'obraNueva',
  },
  {
    title: 'Ampliaciones',
    description: 'Diseño de nuevos espacios a partir de lo que ya existe en tu propiedad.',
    includes: ['Relevamiento de lo existente', 'Diseño de la ampliación', 'Planos para presentar'],
    topic: 'una ampliación',
    plan: 'ampliacion',
  },
  {
    title: 'Relevamientos',
    description: 'Medición y registro de construcciones existentes para trabajar sobre una base real.',
    includes: ['Medición en el lugar', 'Planos del estado actual'],
    topic: 'un relevamiento',
    plan: 'relevamiento',
  },
  {
    title: 'Dirección de obra',
    description: 'Acompañamiento técnico durante la ejecución de tu proyecto.',
    includes: ['Seguimiento de la ejecución', 'Consultas técnicas en obra'],
    topic: 'dirección de obra',
    plan: 'direccion',
  },
];
