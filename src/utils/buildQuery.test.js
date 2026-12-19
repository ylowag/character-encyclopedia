// модульні тести функції buildQuery порожні параметри, повний запит, пробіли, статус all і кодування спецсимволів
import { describe, it, expect } from 'vitest';
import { buildQuery } from './buildQuery';


describe('buildQuery', () => {

  it('повертає пустий рядок для порожніх параметрів і першої сторінки', () =>    
    {
    expect(buildQuery({})).toBe('');
    expect(buildQuery({ name: '', status: '', page: 1 })).toBe('');
  });

  it('формує рядок запиту з усіх параметрів', () => 
    {
    expect(buildQuery({ name: 'rick', status: 'alive', page: 2 })).toBe(
      '?name=rick&status=alive&page=2'
    );
  });

  it('пропускає пробіли в імені та статус all', () => 
    {
    expect(buildQuery({ name: '   ', status: 'all', page: 2 })).toBe('?page=2');
  });

  it('кодує спецсимволи в імені', () => 
    {
    expect(buildQuery({ name: 'rick&morty' })).toBe('?name=rick%26morty');
  });
});
