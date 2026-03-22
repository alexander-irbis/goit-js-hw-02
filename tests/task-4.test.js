import { describe, it, expect } from 'vitest';
import { getShippingCost } from '../js/task-4.js';

describe('getShippingCost', () => {
  it.each([
    ['China', 100],
    ['Chile', 250],
    ['Australia', 170],
    ['Jamaica', 120],
  ])('returns shipping cost for %s', (country, price) => {
    expect(getShippingCost(country)).toBe(
      `Shipping to ${country} will cost ${price} credits`,
    );
  });

  it.each(['Germany', 'Sweden', 'Brazil'])(
    'returns no delivery message for %s',
    (country) => {
      expect(getShippingCost(country)).toBe(
        'Sorry, there is no delivery to your country',
      );
    },
  );
});
