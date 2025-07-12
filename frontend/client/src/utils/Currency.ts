export const formatPrice = (amount: number, currency: string): string => {
  const price = parseFloat(amount + '').toFixed(2);
  const numberFormat = new Intl.NumberFormat(['en-US'], {
    style: 'currency',
    currency,
  });
  return numberFormat.format(+price);
};

export const getCurrencySymbol = (currency: string): string => {
  const symbol = new Intl.NumberFormat('en', { style: 'currency', currency })
    .formatToParts()
    .find((x) => x.type === 'currency');
  return symbol && symbol.value;
};

export const getMinimum = (currency: string): number => {
  const minimumAmount = {
    USD: 0.5,
    AED: 2.0,
    AUD: 0.5,
    BGN: 1.0,
    BRL: 0.5,
    CAD: 0.5,
    CHF: 0.5,
    CZK: 15,
    DKK: 2.5,
    EUR: 0.5,
    GBP: 0.3,
    HKD: 4.0,
    HRK: 0.5,
    HUF: 175,
    INR: 0.5,
    JPY: 50,
    MXN: 10,
    MYR: 2,
    NOK: 3,
    NZD: 0.5,
    PLN: 2,
    RON: 2,
    SEK: 3,
    SGD: 0.5,
    THB: 10,
  };
  return minimumAmount[currency.toUpperCase()] || 0.5;
};
