// модульні тести функції getPageRange перша, остання, середня сторінки та випадок без результатів
import { describe, it, expect } from 'vitest';
import { getPageRange } from './getPageRange';

describe('getPageRange', () => 
    {
  it('коректно рахує межі для першої сторінки', () => 
    {
    expect(getPageRange(1, 10)).toEqual({
      start: 1,
      end: 5,
      hasPrev: false,
      hasNext: true,
    });
  });

  it('коректно рахує межі для останньої сторінки', () => 
    {
    expect(getPageRange(10, 10)).toEqual(
        {
      start: 6,
      end: 10,
      hasPrev: true,
      hasNext: false,
    });
  });

  it('коректно обробляє середину списку і нуль сторінок', () => 
    {
    expect(getPageRange(5, 10)).toEqual(
        {
      start: 3,
      end: 7,
      hasPrev: true,
      hasNext: true,
    });
    expect(getPageRange(1, 0)).toEqual(
        {
      start: 0,
      end: 0,
      hasPrev: false,
      hasNext: false,
    });
  });
});
