// Тести API-модуля з моком fetch перевіряють успішний запит, URL, обробку 404, 500 та помилку мережі
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { fetchCharacters } from './characters';

describe('fetchCharacters', () => 
    {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('повертає список персонажів і викликає fetch із потрібним URL', async () => 
    {
    const fakeData = 
    {
      info: { count: 1, pages: 1, next: null, prev: null },
      results: [{ id: 1, name: 'Rick Sanchez', status: 'Alive', species: 'Human' }],
    };

    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => fakeData,
    });

    const result = await fetchCharacters({ name: 'rick', status: 'alive', page: 2 });

    expect(fetchMock).toHaveBeenCalledWith(
      'https://rickandmortyapi.com/api/character?name=rick&status=alive&page=2'
    );
    expect(result).toEqual(fakeData);
  });

  it('повертає пустий список при відповіді 404 без помилки', async () => 
    {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: false,
      status: 404,
    });

    const result = await fetchCharacters({ name: 'notfound' });

    expect(result.results).toEqual([]);
    expect(result.info.pages).toBe(0);
  });

  it('кидає помилку при відповіді 500', async () => 
    {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: false,
      status: 500,
    });

    await expect(fetchCharacters()).rejects.toThrow('Помилка сервера: 500');
  });

  it('кидає помилку при відхиленому fetch', async () => 
    {
    vi.spyOn(globalThis, 'fetch').mockRejectedValue(new Error('Network fail'));

    await expect(fetchCharacters()).rejects.toThrow('Network fail');
  });
});
