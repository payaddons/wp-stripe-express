import React, { useCallback, useEffect, useState } from 'react';
import {
  usePlaidLink,
  PlaidLinkOptions,
  PlaidLinkOnSuccess,
  PlaidLinkOnExit,
  PlaidLinkOnSuccessMetadata,
} from 'react-plaid-link';
import useLocale from '../../i18n/useLocale';
import Icon from '../Icon';
import './PlaidLink.scss';

interface PlaidLinkProps {
  token: string;
  onReady?: (ready: boolean) => void;
  onLinkSuccess?: (pubToken: string, accountId: string) => void;
  onLinkError?: (err: string) => void;
}

const PlaidLink: React.FC<PlaidLinkProps> = ({
  token,
  onReady,
  onLinkSuccess,
  onLinkError,
}) => {
  const { t } = useLocale();
  const [account, setAccount] = useState(null);

  const onSuccess = useCallback<PlaidLinkOnSuccess>(
    (public_token, metadata: PlaidLinkOnSuccessMetadata) => {
      const primaryAccount = metadata.accounts[0];
      setAccount(primaryAccount);
      onLinkSuccess(public_token, metadata.account_id || primaryAccount.id);
    },
    []
  );

  const onExitHandle = useCallback<PlaidLinkOnExit>((err, metadata) => {
    console.log(err);
    err && onLinkError(err.error_message);
  }, []);

  const config: PlaidLinkOptions = {
    token,
    onSuccess,
    onExit: onExitHandle,
    // onEvent
  };

  const { open, ready, error } = usePlaidLink(config);
  error && onLinkError(error.message);

  const launchPopup = useCallback(
    (e?) => {
      e?.preventDefault();
      open();
    },
    [config]
  );

  useEffect(() => {
    ready && launchPopup();
    ready && onReady && onReady(true);
  }, [ready]);

  if (account) {
    return (
      <div className="plaid-link--connected">
        <span>
          <Icon name="checked" />
          {t('ach.connected.label')}
          {account.mask}
        </span>
        <a className="link-btn" href="#" onClick={launchPopup}>
          {t('ach.connected.change')}
        </a>
      </div>
    );
  }

  return null;
};

export default PlaidLink;
