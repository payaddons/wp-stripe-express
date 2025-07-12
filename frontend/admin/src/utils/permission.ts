import get from 'lodash/get';
import { ROLE } from '../consts/Enum';

export const getRole = () => {
  const role = get(window, 'wp_stripe_setting.role');
  if(role === 'FREE') {
    return ROLE.FREE;
  }
  return parseInt(role);
}

export const isPremium = () => {
  return getRole() > ROLE.FREE
}

export const allowAccess = (role) => {
  const currentRole = getRole();
  return currentRole >= role
}