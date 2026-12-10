const columns = [
  { key: 'criterio', label: 'Criterio', kind: 'leading-column' },
  { key: 'tipos', label: 'Tipos', kind: 'column' },
  { key: 'pista', label: 'Pista para reconocerlos', kind: 'column' },
];

const comparisons = [
  ['Persona gramatical', 'Primera, segunda o tercera', 'Busca las formas yo, tú, él o ella.'],
  ['Información', 'Omnisciente o testigo', 'El omnisciente conoce incluso pensamientos. El testigo cuenta lo que observa o llega a saber.'],
  ['Participación', 'Interno o externo', 'El interno participa en la historia. El externo cuenta los hechos desde fuera.'],
];

function studyMatrix(id, title, columns, entries) {
  return {
    root: { id, title },
    orientation: 'rows',
    columns,
    visualColumns: columns,
    rows: entries.map(([criterion, ...values], index) => {
      const topic = { id: `criterio-${index}`, title: criterion };
      return {
        topic,
        slots: columns.map((column, position) => ({
          columnKey: column.key,
          status: 'resolved',
          topics: [position === 0 ? topic : {
            id: `${topic.id}-${column.key}`,
            title: values[position - 1],
          }],
        })),
      };
    }),
  };
}

export const narradores = studyMatrix(
  'aurora-narradores', 'Tres formas de clasificar al narrador', columns, comparisons,
);

export const movimientos = studyMatrix(
  'aurora-movimientos', 'Movimientos literarios', [
    { key: 'movimiento', label: 'Movimiento', kind: 'leading-column' },
    { key: 'enfoque', label: 'Enfoque', kind: 'column' },
    { key: 'ejemplo', label: 'Ejemplo', kind: 'column' },
  ], [
    ['Neoclasicismo', 'Razón, reglas y finalidad didáctica', 'Las fábulas de Samaniego'],
    ['Romanticismo', 'Libertad, sentimientos y conflicto individual', 'Rimas, de Bécquer'],
    ['Realismo', 'Observación de la sociedad y de la vida cotidiana', 'La Regenta, de Clarín'],
    ['Naturalismo', 'Influencia del medio y de la herencia', 'Los pazos de Ulloa, de Pardo Bazán'],
  ],
);
