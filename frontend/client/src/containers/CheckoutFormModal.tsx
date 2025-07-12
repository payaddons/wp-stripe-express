import React, { useState } from 'react';
import Modal from '../components/Modal/Modal';
import CheckoutForm from './CheckoutForm';

const CheckoutFormModal = (props) => {
  const [show, setVisible] = useState(true);

  return (
    <Modal
      show={show}
      handleClose={() => {
        setVisible(false);
      }}
    >
      <CheckoutForm {...props} />
    </Modal>
  );
};

export default CheckoutFormModal;
