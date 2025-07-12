import React, { useState, useEffect } from 'react';
import { PaymentRequestButtonElement } from '@stripe/react-stripe-js';
import StripeExpress from '../components/StripeExpress';
import InjectStripe from './injectStripe';
import Spinner from '../components/Spinner';
import Alert, { AlertType } from '../components/Alert';
import { SuccessMessage, FailedMessage } from '../components/PaymentResult';

export default InjectStripe(
  ({
    stripe,
    service,
    country,
    label,
    amount,
    currency,
    buttonType,
    buttonTheme,
    buttonHeight,
    metadata,
    redirect,
    successUrl,
    cancelUrl,
  }: any) => {
    const [paymentRequest, setPaymentRequest] = useState(null);
    const [clientSecret, setClientSecret] = useState(null);
    const [errorMsg, setErrorMsg] = useState('');
    const [success, setSuccess] = useState(false);
    const [loading, setLoading] = useState(true);
    const [available, setAvailable] = useState(true);

    const buttonStyle = {
      paymentRequestButton: {
        type: buttonType || 'default',
        // One of 'default', 'book', 'buy', or 'donate'
        // Defaults to 'default'
        theme: buttonTheme || 'dark',
        // One of 'dark', 'light', or 'light-outline'
        // Defaults to 'dark'
        height: (buttonHeight || 40) + 'px',
      },
    };

    const fetchClientSecret = async () => {
      const { clientSecret: cs } = await service.createPaymentIntent({
        amount,
        currency,
        metadata,
      });
      setClientSecret(cs);
    };

    useEffect(() => {
      if (stripe) {
        const pr = stripe.paymentRequest({
          country,
          currency,
          total: {
            label,
            amount: Math.round(amount * 100),
          },
          requestPayerName: true,
          requestPayerEmail: true,
        });
        // Check the availability of the Payment Request API.
        pr.canMakePayment().then((result) => {
          setLoading(false);
          if (result) {
            fetchClientSecret();
            setPaymentRequest(pr);
          } else {
            setAvailable(false);
          }
        });
      }
    }, [stripe]);

    if (paymentRequest) {
      paymentRequest.on('paymentmethod', async (event) => {
        setErrorMsg('');
        // Confirm the PaymentIntent without handling potential next actions (yet).
        const {
          paymentIntent,
          error: confirmError,
        } = await stripe.confirmCardPayment(
          clientSecret,
          {
            payment_method: event.paymentMethod.id,
          },
          { handleActions: false }
        );

        if (confirmError) {
          // Report to the browser that the payment failed.
          event.complete('fail');
          setErrorMsg(confirmError.message || 'Pay failed!');
        } else {
          // Report to the browser that the confirmation was successful, prompting
          // it to close the browser payment method collection interface.
          event.complete('success');
          // Let Stripe.js handle the rest of the payment flow, including 3D Secure if needed.
          if (
            paymentIntent.status === 'requires_action' ||
            paymentIntent.status === 'requires_source_action'
          ) {
            // Let Stripe.js handle the rest of the payment flow.
            const { error } = await stripe.confirmCardPayment(clientSecret);
            if (error) {
              // The payment failed -- ask your customer for a new payment method.
              setErrorMsg(
                error.message || 'Pay failed, require a new payment method!'
              );
            } else {
              // The payment has succeeded.
              setSuccess(true);
            }
          } else {
            // The payment has succeeded.
            setSuccess(true);
          }
        }
      });
    }

    if (success) {
      return <SuccessMessage redirect={redirect} successUrl={successUrl} />;
    } else if (errorMsg) {
      return (
        <FailedMessage
          error={errorMsg}
          redirect={redirect}
          cancelUrl={cancelUrl}
        />
      );
    }

    return (
      <StripeExpress>
        {loading && (
          <div className="spinner-container">
            <Spinner />
          </div>
        )}
        {!success && paymentRequest && (
          <PaymentRequestButtonElement
            options={{ paymentRequest, style: buttonStyle }}
          />
        )}
        {!available && (
          <Alert
            type={AlertType.error}
            message={'Your browser or device does not support yet.'}
          />
        )}
      </StripeExpress>
    );
  }
);
