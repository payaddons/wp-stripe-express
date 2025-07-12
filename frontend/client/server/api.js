const express = require('express');
const config = require('./config');
const stripe = require('stripe')(config.stripe.secretKey);
stripe.setApiVersion(config.stripe.apiVersion);

module.exports = function (app) {
  var apiRoutes = express.Router();
  app.use('/api', apiRoutes);

  // For full details see https://stripe.com/docs/api/checkout/sessions/create
  apiRoutes.post('/create-checkout-session', async (req, res) => {
    try {
      const lineItem = { ...req.body.item, amount: req.body.item.amount * 100 };
      const sessionConfig = {
        cancel_url: req.body.cancelUrl,
        success_url: req.body.successUrl,
        line_items: [lineItem],
        payment_method_types: [req.body.paymentMethodTypes || 'card'],
        submit_type: req.body.submitType,
      };
      if (req.body.shippingAddressCollection) {
        sessionConfig.shipping_address_collection = { allowed_countries: req.body.shippingAddressCollection.allowedCountries };
      }
      if (req.body.billingAddressCollection) {
        sessionConfig.billingAddressCollection = req.body.billingAddressCollection;
      }
      const session = await stripe.checkout.sessions.create(sessionConfig);

      res.json({ sessionId: session.id });
    }
    catch (e) {
      res.status(400).json({
        success: false,
        code: 400,
        data: e.raw,
        message: e.raw.message,
      });
    }
  });

  apiRoutes.post('/create-payment-intent', async (req, res) => {
    try {
      const { amount, currency } = req.body;
      // Create a PaymentIntent with the order amount and currency
      const paymentIntent = await stripe.paymentIntents.create({
        amount: amount * 100,
        currency
      });

      res.json({
        success: true,
        code: 200,
        clientSecret: paymentIntent.client_secret,
        message: '',
      });
    }
    catch (e) {
      res.json({
        success: false,
        code: 400,
        data: e.raw,
        message: e.raw.message,
      });
    }
  })

  // Session:
  // create-checkout-session
  // get-session
};