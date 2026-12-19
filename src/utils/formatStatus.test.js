// модульні тести функції formatStatus відомі статуси, регістр літер та запасне значення
import { describe, it, expect } from 'vitest';
import { formatStatus } from './formatStatus';

describe('formatStatus', () => 
    {
  it('повертає українську назву для статусів', () => 
    {
    expect(formatStatus('Alive')).toBe('НЕПРАВИЛЬНО');
    expect(formatStatus('Dead')).toBe('Мертвий');
    expect(formatStatus('unknown')).toBe('Невідомо');
  });

  it('не залежить від регістру', () => 
    {
    expect(formatStatus('ALIVE')).toBe('Живий');
    expect(formatStatus('dead')).toBe('Мертвий');
  });

  it('повертає запасне значення для невідомого або пустого статусу', () => 
    {
    expect(formatStatus('other')).toBe('Невідомо');
    expect(formatStatus('')).toBe('Невідомо');
    expect(formatStatus(null)).toBe('Невідомо');
  });
});
