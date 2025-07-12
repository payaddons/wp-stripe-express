import React, { useState } from 'react';
import { storiesOf } from '@storybook/react';
import Donation from '../components/Donation/Donation';
import PaymentSuccess from '../components/PaymentSuccess';
import PaymentResult, { SuccessMessage, FailedMessage } from '../components/PaymentResult';
import SubmitButton, { PaymentStatus } from '../components/SubmitButton';
import Spinner from '../components/Spinner';
import Alert, { AlertType } from '../components/Alert';
import RadioPricingTable from '../components/Form/RadioGroup/SimpleTable';

storiesOf('Components', module)
.add('Donation', () => {
  const [amount, setAmount] = useState(0);
  return <Donation amount={amount} onAmountChange={setAmount} />;
})
.add('SubmitButton', () => {
  return <>
  <SubmitButton label={'Pay Now'} />
  <SubmitButton status={PaymentStatus.LOADING} />
  <SubmitButton status={PaymentStatus.SUCCESS} />
  </>;
})
.add('Spinner', () => {
  return <Spinner />;
})
.add('Success Message', () => {
  return <PaymentSuccess title={'Thanks for your shopping'} />;
})
.add('Payment Success', () => {
  return <SuccessMessage />;
})
.add('Payment Success redirect', () => {
  return <SuccessMessage redirect successUrl={'http://baidu.com'}/>;
})
.add('Payment Failed', () => {
  return <FailedMessage error={'something wrong..'} />;
})
.add('Payment Failed redirect', () => {
  return <FailedMessage error={'something wrong..'} redirect cancelUrl={'http://baidu.com'}/>;
})
.add('Input Group', () => {
  return <div className="stripe-express"><div className="input-group">
  <input type="text" className="form-control" placeholder="hint"/>
  <div className="input-group-addon">com.cn</div>
</div></div>;
})
.add('Radio Group -- SimpleTable', () => {
  const data = [
    { value: 'p-xxxx1', title: 'Startup', subTitle: '$29/mo', desc: 'Up to 5 job posting'},
    { value: 'p-xxxx2', title: 'Business', subTitle: '$99/mo', desc: 'Up to 50 job posting'},
    { value: 'p-xxxx3', title: 'Enterprice', subTitle: '$249/mo', desc: 'Up to 500 job posting'}
  ];

  const [value, setValue] = useState(data[0].value);
  return <RadioPricingTable prices={data} value={value} onChanged={setValue} name="pricing-rdo" />;
})
.add('Message', () => {
  return <>
  <Alert message="xxx lalala"/>
  <Alert type={AlertType.success} message="xxx lalala"/>
  </>;
});
