import React from 'react';
import IconButton from '../images/elements/button.svg';
import IconACH from '../images/elements/ach.svg';
import IconCF7 from '../images/elements/cf7.svg';
import IconProduct from '../images/elements/product.svg';
import IconAlipay from '../images/elements/alipay.svg';
import IconWeChat from '../images/elements/wechat.svg';
import IconAppleGoog from '../images/elements/applegoog.svg';
import IconDonation from '../images/elements/donation.svg';
import IconForm from '../images/elements/form.svg';
import IconInput from '../images/elements/input.svg';
import IconLink from '../images/elements/link.svg';
import IconStripeForm from '../images/elements/stripe-form.svg';
import IconSub from '../images/elements/sub-button.svg';
import IconSublist from '../images/elements/sub-list.svg';

const ElementIcons = {
  'button': IconButton,
  'input': IconInput,
  'link': IconLink,
  'cf7': IconCF7,
  'product': IconProduct,
  'donation': IconDonation,
  'sublink': IconLink,
  'subbutton': IconSub,
  'sublist': IconSublist,
  'alipay': IconAlipay,
  'wechat': IconWeChat,
  'prb': IconAppleGoog,
  'ach': IconACH,
  'form': IconForm,
  'stripeform': IconStripeForm,
}

export const ElementIcon = ({ name }) => {
  return (<img src={ElementIcons[name] || IconButton} />);
};

interface Props {
  glyph: string,
  title?: string,
  className?: string,
}

export default (props: Props) => {
  const { className = 'icon', glyph = '', title, ...restProps } = props;
  return (
    <svg className={className} {...restProps}>
      {title ? <title>{title}</title> : null}
      <use xlinkHref={`#${glyph}`} />
    </svg>
  );
}