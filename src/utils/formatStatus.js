// перекладає статус персонажа з API українською мовою та повертає Невідомо для невідомих значень
export function formatStatus(status) 
{
  const labels = 
  {
    alive: 'Живий',
    dead: 'Мертвий',
    unknown: 'Невідомо',
  };

  return labels[status?.toLowerCase()] || 'Невідомо';
}
