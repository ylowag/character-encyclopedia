// Формує рядок query-параметрів для URL, пропускає порожні значення та кодує спецсимволи
export function buildQuery({ name = '', status = '', page = 1 } = {})
 {
  const params = new URLSearchParams();

  if (name.trim()) params.set('name', name.trim());
  if (status && status !== 'all') params.set('status', status);
  if (page > 1) params.set('page', page);

  const str = params.toString();
  return str ? `?${str}` : '';
}

