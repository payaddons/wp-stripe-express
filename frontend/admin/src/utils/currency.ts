export const formatPrice = (amount: number | string, currency: string): string => {
  const price = parseFloat(amount).toFixed(2);
  const numberFormat = new Intl.NumberFormat(['en-US'], {
    style: 'currency',
    currency,
    currencyDisplay: 'symbol',
  });
  return numberFormat.format(+price);
};

export const getCurrencySymbol = (currency: string): string => {
  const symbol = new Intl.NumberFormat('en', { style: 'currency', currency })
    .formatToParts()
    .find((x) => x.type === 'currency');
  return symbol && symbol.value;
};