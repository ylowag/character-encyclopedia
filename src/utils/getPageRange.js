// Обчислює межі видимого діапазону сторінок і визначає, чи активні кнопки Назад і Вперед
export function getPageRange(current, total)
{
  if (!total || total < 1)
     {
    return { start: 0, end: 0, hasPrev: false, hasNext: false };
  }

  let start = Math.max(1, current - 2);
  let end = Math.min(total, start + 4);

  if (end - start < 4) 
    {
    start = Math.max(1, end - 4);
  }

  return  {
    start,
    end,
    hasPrev: current > 1,
    hasNext: current < total,
  };
}
