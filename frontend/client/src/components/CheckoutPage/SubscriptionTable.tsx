import React, { useState } from 'react';
import head from 'lodash/head';
import Alert from '../Alert';
import useLocale from '../../i18n/useLocale';
import SimpleTable from '../Form/RadioGroup/SimpleTable';
import { Price } from '../../Types';
import connectCheckoutPage, {
  InjectedProps,
} from '../../containers/connectCheckoutPage';

interface Props extends InjectedProps {
  prices: Price[];
  defaultValue?: string;
}

export default connectCheckoutPage((props: Props) => {
  const {
    buttonLabel,
    values: { quantity = 1 },
    defaultValue,
    prices,
    onSubmit,
    processing,
    error,
  } = props;
  const { t } = useLocale();
  const [price, setPrice] = useState(defaultValue || head(prices).id);

  const handleSubmit = (e): void => {
    onSubmit(e, {
      quantity,
      price,
    });
  };
  return (
    <React.Fragment>
      <SimpleTable value={price} prices={prices} onChanged={setPrice} />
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
