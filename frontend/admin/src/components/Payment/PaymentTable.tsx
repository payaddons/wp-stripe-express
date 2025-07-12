import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { formatCreatedTime } from "../../utils/common";
import classnames from "classnames";
import { connect } from "react-redux";
import Table from '../Table';
import { formatPrice } from "../../utils/currency";
import { getPaymentDetailUrl } from "../../consts/Template";
import Icon from "../Icon";
import "./PaymentTable.scss";

interface Props {
  items: Array<{
    id: string;
    amount: number;
    currency: string;
    status: string;
    description: string;
    customer?: {
      email: string;
      name: string;
    };
    created: string;
  }>;
  total: number;
  onNextPageChange: () => void;
  onPrePageChange: () => void;
}

const TableHeader = () => {
  return (
    <div className="table-header">
      <span></span>
    </div>
  );
};

const DescLink = connect((state) => ({
  mode: state.setting.mode,
}))(({ id, desc, mode }) => {
  const url = getPaymentDetailUrl(mode, id);
  return (
    <span>
      <a href={url} target="_blank">
        {desc ? desc : id}
      </a>
    </span>
  );
});

const StatusBar = ({ status }) => {
  const { t } = useTranslation();
  let StatusIcon, label, statusClassnames;
  switch (status) {
    case "succeeded":
      StatusIcon = <Icon glyph="icon-seleted" />;
      label = t("page.payment.table.column.status.success");
      statusClassnames = "success";
      break;
    case "canceled":
      StatusIcon = <Icon glyph="icon-close" />;
      label = t("page.payment.table.column.status.cancel");
      statusClassnames = "cancel";
      break;
    case "requires_source":
    default:
      StatusIcon = <Icon glyph="icon-history" />;
      label = t("page.payment.table.column.status.pending");
      statusClassnames = "pending";
      break;
  }

  return (
    <span className={classnames("badge", statusClassnames)}>
      {label}
      {StatusIcon}
    </span>
  );
};

const cols = [{
  key: 'amount',
  title: 'page.payment.table.column.amount',
  classes: 'amount',
  renderer: (data) => 
  <span className="payment-column__price">
    {formatPrice(data.amount, data.currency)}
</span>
}, {
  key: 'status',
  classes: 'status',
  title: '',
  renderer: (data) => <StatusBar status={data.status} />
}, {
  key: 'desc',
  title: 'page.payment.table.column.desc',
  renderer: (data) => <DescLink id={data.id} desc={data.description} />
}, {
  key: 'customer',
  title: 'page.payment.table.column.customer',
}, {
  key: 'createdTime',
  title: 'page.payment.table.column.date'
}];

export default (props: Props) => {
  const { items, total, onNextPageChange, onPrePageChange } = props;
  const [currentPage, setCurrentPage] = useState(1);

  const dataSource = items.map(item => ({
    ...item,
    customer: item.customer.email || '',
    createdTime: formatCreatedTime(parseInt(item.created))
  }));

  const pagination = {
    total,
    currentPage
  };

  return (
    <div className="payment-table--container">
      <TableHeader />
      <Table columns={cols} dataSource={dataSource} pagination={pagination} onPaging={(page) => {
        setCurrentPage(page);
        currentPage > page ? onPrePageChange() : onNextPageChange();
    }} />
    </div>
  );
};
