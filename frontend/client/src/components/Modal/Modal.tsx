import React from 'react';
import Modal from 'react-overlays/Modal';
import Icon from '../Icon';
import './Modal.scss';

type Props = {
  show: boolean;
  chidren: React.ReactNode;
  size?: 'sm' | 'medium' | 'lg';
  title?: string;
  handleClose?: () => void;
};

export default ({ show, size, handleClose, title = '', children }) => {
  return (
    <Modal show={show} className="itstripe-modal">
      <div className={'itstripe-modal-dialog ' + size}>
        <div className="itstripe-modal-content">
          <div className="itstripe-modal-header">
            <span className="itstripe-modal-title">{title}</span>
            <button
              type="button"
              className="itstripe-modal-close"
              onClick={handleClose}
            >
              <Icon name="close" size={25} />
            </button>
          </div>
          <div className="itstripe-modal-body">{children}</div>
        </div>
      </div>
    </Modal>
  );
};
