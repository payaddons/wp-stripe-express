import { formatPrice } from './Currency';

it('`formatPrice` method should works', () => {
  expect(formatPrice(1000, 'usd')).toBe('$1,000.00');
  expect(formatPrice(100, 'usd')).toBe('$100.00');
  expect(formatPrice(1000, 'eur')).toBe('€1,000.00');
  expect(formatPrice(100, 'eur')).toBe('€100.00');
  expect(formatPrice(1000, 'cad')).toBe('CA$1,000.00');
  expect(formatPrice(100, 'cad')).toBe('CA$100.00');
  expect(formatPrice(1000, 'cny')).toBe('CN¥1,000.00');
  expect(formatPrice(100, 'cny')).toBe('CN¥100.00');
});
