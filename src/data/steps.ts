export interface Step {
  title: string;
  text: string;
}

export const steps: Step[] = [
  { title: 'Consulta', text: 'Contanos qué necesitás. La consulta y el presupuesto son sin cargo.' },
  { title: 'Relevamiento', text: 'Medimos y registramos el terreno o la construcción existente.' },
  { title: 'Proyecto', text: 'Desarrollamos los planos y los ajustamos con vos.' },
  { title: 'Presentación', text: 'Te acompañamos con la documentación ante el municipio.' },
];
