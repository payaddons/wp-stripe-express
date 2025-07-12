## Stripe-Pro-Checkout-Widget

### Checkout-One-Time Usage

```
// client.js
import OneTimePayment from 'stripe-pro/widget/OneTimePayment'
const clientOnlyConfig = {
  setting: {
    items*: [{sku: 'sku_123', quantity: 1}],
    customerEmail,
    billingAddressCollection,
    shippingAddressCollection,
    submitType: 'auto', 'book', 'donate', 'pay'
  }
  stripe: {
    apikey*: xxx,
    successUrl*: 'https://your-website.com/success',
    cancelUrl*: 'https://your-website.com/canceled',
  }
}
const customizeConfig = {
  setting: {
    payment_method_types*: 'card', 'ideal', 'fpx'
  }
  stripe: xxx
}

const demo = new OneTimePayment(config);
demo.mount('#oneTimeDiv');


```

### Server API
|api name| type | parameters| description|
---|---|---|---
createSession| post| [sampe](https://github.com/stripe-samples/checkout-one-time-payments/blob/master/client-and-server/server/node/server.js)|
createPaymentIntent| post| [sample](https://github.com/stripe/stripe-payments-demo/blob/master/server/node/routes.js) |
getPaymentIntentStatus| get| used to get real payment result after redirect 
webhooks| post| used to get real payment result or do the actual charge like 3d or source payment as wechat