import React, { useEffect, useState } from 'react';
import head from 'lodash/head';
import last from 'lodash/last';
import { getPaymentList } from '../services';
import { IPayment } from '../types';
import PaymentTable from '../components/Payment/PaymentTable';

interface Props {
  items: IPayment[],
  searchText: string,
  setSearchText: (text: string) => void
}

const PaymentPage: React.FC<Props> = ({ ...rest }) => {
  const [payments, setPayments] = useState([]);
  const [total, setTotal] = useState(0);

  async function fetchData(params) {
    const resp = await getPaymentList(params);
    setPayments(resp.list);
    setTotal(resp.total);
  }

  const handlePrePageChange=() => {
    fetchData({
      endingBefore: head(payments).id
    });
  }
  const handleNextPageChange=() => {
    fetchData({
      startingAfter: last(payments).id
    });
  }
  useEffect(() => {
    fetchData();
  }, []);
  return (<PaymentTable total={total} onNextPageChange={handleNextPageChange} onPrePageChange={handlePrePageChange} items={payments} {...rest} />);
}

export default PaymentPage;