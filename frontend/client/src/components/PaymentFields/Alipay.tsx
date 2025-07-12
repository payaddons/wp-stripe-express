import React from 'react';
import useLocale from '../../i18n/useLocale';

const AlipayField = () => {
  const { t } = useLocale();
  return (
    <div className="payment-info">
      <span className="tip">{t('form.alipay.tip')}</span>
    </div>
  );
};

export default AlipayField;
