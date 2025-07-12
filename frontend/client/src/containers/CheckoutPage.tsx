import React from 'react';
import ButtonCheckout from '../components/CheckoutPage/Button';
import DonateCheckout from '../components/CheckoutPage/Donate';
import CustomInputCheckout from '../components/CheckoutPage/CustomInput';
import NameImageCheckout from '../components/CheckoutPage/NameImage';
import SubscriptionCheckout from '../components/CheckoutPage/Subscription';
import SubscriptionTable from '../components/CheckoutPage/SubscriptionTable';
import Type from '../consts/ElementTypes';

const TypeComponents = {
  [Type.Button]: ButtonCheckout,
  [Type.Donation]: DonateCheckout,
  [Type.Input]: CustomInputCheckout,
  [Type.Product]: NameImageCheckout,
  [Type.Subscription_Single_Button]: SubscriptionCheckout,
  [Type.Subscription_List]: SubscriptionTable,
};

export default ({ type, item, ...rest }) => {
  if (!TypeComponents[type]) {
    return <span>Not supported type: {type}</span>;
  }
  const Com = TypeComponents[type];
  return <Com values={item} {...rest} component={TypeComponents[type]} />;
};
