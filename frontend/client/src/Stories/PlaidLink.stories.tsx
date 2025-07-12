import React from 'react';
import { storiesOf } from '@storybook/react';
import PlaidLinkButton from '../containers/PlaidLink';
import { WrapperConfigSetter } from './ConfigSetter';
const HOCAlipayButton = WrapperConfigSetter(PlaidLinkButton);

const config = {
  currency: 'usd',
  baseUrl: 'http://localhost:4000/demo/api',
  // baseUrl: 'https://api.itstripe.com/demo/api',
};

storiesOf('PlaidLink', module)
  .add('Button', () => {
    return (
      <>
        <PlaidLinkButton {...config} enableAmountField enablePhoneField  />
      </>
    );
  })