// Виконує HTTP-запити до Rick and Morty API перетворює 404 на порожній список та викидає помилки для інших помилок
import { buildQuery } from '../utils/buildQuery';

const API_URL = 'https://rickandmortyapi.com/api/character';

export async function fetchCharacters(params = {}) 
{
  const query = buildQuery(params);
  const res = await fetch(`${API_URL}${query}`);

  if (res.status === 404) 
    {
    return {
         info: 
         { count: 0, 
            pages: 0,
             next: null,
              prev: null
             }, 
         results: [] };
  }

  if (!res.ok) 
    {
    throw new Error(`Помилка сервера: ${res.status}`);
  }

  return res.json();
}
