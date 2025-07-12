export const getPaymentDetailUrl = (mode, id) => `https://dashboard.stripe.com/${mode}/payments/${id}`;
export const getPriceDetailUrl = (mode, id) => `https://dashboard.stripe.com/${mode}/prices/${id}`;

export const SHORT_CODE_TEMPLATE = (id:string) => `[stripe-express id="${id}"]`;
export const stripePriceUrl = `https://dashboard.stripe.com/test/products/create`;
export const paymentMethodUrl = 'https://stripe.com/docs/payments/payment-methods/integration-options#payment-method-product-support';