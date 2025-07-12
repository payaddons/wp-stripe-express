import React from 'react';
import Alert from '../Alert';
import useLocale from '../../i18n/useLocale';
import connectCheckoutPage, {
  InjectedProps,
} from '../../containers/connectCheckoutPage';

export default connectCheckoutPage((props: InjectedProps) => {
  const {
    buttonLabel,
    values: { quantity = 1, price },
    onSubmit,
    processing,
    error,
  } = props;
  const { t } = useLocale();
  const handleSubmit = (e): void => {
    onSubmit(e, {
      quantity,
      price,
    });
  };
  return (
    <React.Fragment>
      <button
        type="submit"
        className="btn btn-primary full-width"
        onClick={handleSubmit}
      >
        {processing ? t('button.processing') : buttonLabel}
      </button>
      {error && <Alert message={error} />}
    </React.Fragment>
  );
});
