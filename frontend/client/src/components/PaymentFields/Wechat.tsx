import React, { useEffect } from 'react';
import QRCode from 'qrcode';
import Icon from '../Icon';
import useLocale from '../../i18n/useLocale';

const Scan = () => {
  const { t } = useLocale();
  return (
    <span className="tip">
      <Icon name="scan" size={30} />
      {t('form.wechat.before.scan.tip')}
    </span>
  );
};

const QRScan = ({ QRCodeUrl }) => {
  const { t } = useLocale();
  useEffect(() => {
    if (QRCodeUrl) {
      const qrOption = {
        errorCorrectionLevel: 'H',
        type: 'image/jpeg',
        quality: 0.3,
        margin: 1,
      };
      QRCode.toDataURL(QRCodeUrl, qrOption, function (err, url) {
        if (err) throw err;
        const img: any = document.getElementById('wechat-qrcode');
        img.src = url;
      });
    }
  }, [QRCodeUrl]);
  return (
    <div className="wechat-qrcode-section">
      <img id="wechat-qrcode" />
      <span className="tip">
        <Icon name="scan" size={30} />
        {t('form.wechat.scan.tip')}
      </span>
    </div>
  );
};

const WeChatField = ({ QRCodeUrl }) => {
  return (
    <div className="payment-info">
      {QRCodeUrl ? <QRScan QRCodeUrl={QRCodeUrl} /> : <Scan />}
    </div>
  );
};

export default WeChatField;
