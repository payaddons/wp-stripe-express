export enum THEME {
  STRIPE = 'stripe',
  NIGHT = 'night',
  FLAT = 'flat',
}

export default {
  [THEME.STRIPE]: {
    theme: THEME.STRIPE as string,
  },
  [THEME.NIGHT]: {
    theme: THEME.NIGHT as string,
    labels: 'floating',
  },
  [THEME.FLAT]: {
    theme: THEME.FLAT as string,
  },
};
