// src/utils/price.test.js
import { describe, test, expect } from 'vitest';
import { formatPrice } from './price';

describe('formatPrice', () => {
  test('добавляет символ рубля к числу', () => {
    expect(formatPrice(1000)).toBe('1000 ₽');
  });

  test('работает с нулем', () => {
    expect(formatPrice(0)).toBe('0 ₽');
  });
});