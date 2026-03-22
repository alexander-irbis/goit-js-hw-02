import { describe, it, expect } from 'vitest';
import { makeTransaction } from '../js/task-1.js';

describe('makeTransaction', () => {
  it('returns order message when funds are sufficient', () => {
    expect(makeTransaction(5, 3000, 23000)).toBe(
      'You ordered 5 droids worth 15000 credits!',
    );
  });

  it('returns order message when funds are exactly enough', () => {
    expect(makeTransaction(10, 500, 5000)).toBe(
      'You ordered 10 droids worth 5000 credits!',
    );
  });

  it('returns insufficient funds when total exceeds credits', () => {
    expect(makeTransaction(10, 5000, 8000)).toBe('Insufficient funds!');
  });

  it('returns insufficient funds when credits are less than total', () => {
    expect(makeTransaction(8, 2000, 10000)).toBe('Insufficient funds!');
  });
});
