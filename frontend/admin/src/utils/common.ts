import format from 'date-fns/format';
import { getPaymentLink } from '../services';
import copyToClipboard from './copyToClipboard';
import {formatPrice} from './currency';
import { SHORT_CODE_TEMPLATE } from '../consts/Template';

export const formatDate = (date, pattarn = 'PP') => {
  if (!(date instanceof Date)) {
    return format(new Date(date), pattarn);
  }
  return format(date, pattarn);
}

export const formatCreatedTime = (seconds: number, pattarn = 'Pp') => {
  return formatDate(seconds * 1000, pattarn);
}

export const formatPricingLabel = (currency, amount, recurring) => {
  if(!recurring) {
    return `${formatPrice(amount, currency)}`;
  }
  return `${formatPrice(amount, currency)} / ${recurring.interval_count} ${recurring.interval}`
};

export const copyShortCode = (name: string) => copyToClipboard(SHORT_CODE_TEMPLATE(name));

export const copyPaymentLink = async (elementId: string) => {
  const { url } = await getPaymentLink(elementId);
  copyToClipboard(url);
}