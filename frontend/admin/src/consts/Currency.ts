enum SupportedCurrency {
  'AUD' = 'aud',
  'CAD' = 'cad',
  'CNY' = 'cny',
  'EUR' = 'eur',
  'GBP' = 'gbp',
  'HKD' = 'hkd',
  'JPY' = 'jpy',
  'USD' = 'usd',
  'MYR' = 'myr',
}

export const SupportedCurrencyList = Object.keys(SupportedCurrency).map(key => SupportedCurrency[key]).filter(k => !(parseInt(k) >= 0));
export default SupportedCurrency;