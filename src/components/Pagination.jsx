// Панель перемикання сторінок Назад / Вперед із блокуванням кнопок на першій і останній сторінках
import { getPageRange } from '../utils/getPageRange';

export function Pagination({ page, totalPages, onPageChange }) 
{
  if (totalPages <= 0) return null;

  const { hasPrev, hasNext } = getPageRange(page, totalPages);

  return (
    <div className="pagination">
      <button onClick={() => onPageChange(page - 1)} disabled={!hasPrev}>
        Назад
      </button>
      <span>
        {page} / {totalPages}
      </span>
      <button onClick={() => onPageChange(page + 1)} disabled={!hasNext}>
        Вперед
      </button>
    </div>
  );
}
