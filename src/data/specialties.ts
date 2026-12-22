// Las tres especialidades que destaca el cliente, arriba de los servicios.
export interface Specialty {
  title: string;
  description: string;
}

export const specialties: Specialty[] = [
  {
    title: 'Planos de arquitectura',
    description: 'Relevamientos y ampliaciones. Planos de obra nueva y de construcciones existentes, plantas, cortes, fachadas y regularización de obras.',
  },
  {
    title: 'Planos de estructura',
    description: 'Documentación gráfica estructural y coordinación con profesionales habilitados para los cálculos, visados o certificaciones que correspondan.',
  },
  {
    title: 'Planos eléctricos',
    description: 'Documentación de instalaciones eléctricas y coordinación profesional para las certificaciones que correspondan.',
  },
];
