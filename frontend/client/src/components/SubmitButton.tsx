import React from 'react';
import useLocale from '../i18n/useLocale';
import Icon from './Icon';
import classnames from 'classnames';
import './SubmitButton.scss';

export enum PaymentStatus {
  INIT = 'INIT',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR',
}

export default ({
  label,
  error = '',
  status = PaymentStatus.INIT,
  ...rest
}: {
  label: string;
  error: string;
  status: PaymentStatus;
  onClick?: any;
} & React.ReactElement<HTMLButtonElement>) => {
  const { t } = useLocale();
  let LabelContent = null;

  switch (status) {
    case PaymentStatus.LOADING:
      LabelContent = () => {
        return (
          <>
            <Icon name="loading" />
            {t('button.processing')}
          </>
        );
      };
      break;
    case PaymentStatus.SUCCESS:
      LabelContent = () => {
        return (
          <>
            <Icon name="checked" />
            {t('form.result.pay.success')}
          </>
        );
      };
      break;
    case PaymentStatus.INIT:
    default:
      LabelContent = () => <>{label}</>;
      break;
  }
  const classname = classnames({
    'button-submit--error': error,
    'button-success': PaymentStatus.SUCCESS === status,
  });
  return (
    <button
      className={`button-submit ${classname}`}
      type="submit"
      disabled={status !== PaymentStatus.INIT}
      {...rest}
    >
      <LabelContent />
    </button>
  );
};
