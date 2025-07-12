import React from 'react';
import Modal from 'react-overlays/Modal';
import { useTranslation } from "react-i18next";
import Icon from '../Icon';
import './Modal.scss';

type Props = {
  show: boolean;
  chidren: React.ReactNode;
  size?: 'sm' | 'medium' | 'lg';
  handleClose?: () => void;
};

export default ({ show, size, title, onClose, onCancel, onConfirm, showClose = true, classNames = '', children }) => {
  const { t } = useTranslation();
  return (
    <Modal show={show} className={'modal wp-core-ui wp-stripe ' + classNames}>
      <div className={'modal-dialog ' + size}>
        <div className="modal-content">
          <div className="modal-header">
            <span className="modal-title">{title}</span>
            {showClose && <button type="button" className="close" onClick={onClose}>
              <Icon glyph="icon-close" />
            </button> }
          </div>
          <div className="modal-body">{children}</div>
          <div className="modal-footer">
            <button className="button muted-button" onClick={onCancel}>{t('global.button.cancel')}</button>
            <button className="button-primary" onClick={onConfirm}>{t('global.button.confirm')}</button>
          </div>
        </div>
      </div>
    </Modal>
  );
};
