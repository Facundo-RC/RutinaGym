export const CATEGORIES = [
  { id: 'suplementos', label: 'Suplementos' },
  { id: 'accesorios', label: 'Accesorios' },
  { id: 'equipamiento', label: 'Equipamiento' },
  { id: 'indumentaria', label: 'Indumentaria' },
]

export const getCategoryLabel = (id) =>
  CATEGORIES.find((c) => c.id === id)?.label ?? id
