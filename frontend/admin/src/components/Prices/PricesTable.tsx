import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { formatCreatedTime } from '../../utils/common';
import take from 'lodash/take';
import drop from 'lodash/drop';
import { connect } from 'react-redux';
import { formatPricingLabel } from '../../utils/common';
import { getPriceDetailUrl, stripePriceUrl } from '../../consts/Template';
import Table from '../Table';
import { IPrice } from '../../types';

const PAGE_SIZE = 10;

interface Props {
  items: Array<IPrice>,
  searchText: string,
  setSearchText: (text: string) => Promise<null>,
}

const TableHeader = () => {
  const { t } = useTranslation();
  return <div className="table-header">
    <span>
      {/* <a className="button" onClick={onCreateButtonClick}>Quick Create</a> */}
      &nbsp;&nbsp;
      <a href={stripePriceUrl} target="_blank" rel="noopener noreferrer" className="button">{t('page.price.header.button.create.from.stripe')}</a>
    </span>
  </div>
}

const DescLink = connect((state) => ({
  mode: state.setting.mode
}))(({ id, mode }) => {
  const url = getPriceDetailUrl(mode, id);
  return <span>
    <a href={url} target="_blank">{id}</a>
  </span>
});

const cols = [{
  key: 'id',
  title: 'page.price.table.column.id',
  renderer: data => <DescLink id={data.id}/>
}, {
  key: 'priceLabel',
  title: 'page.price.table.column.name',
}, {
  key: 'product',
  title: 'page.price.table.column.product',
  renderer: date => date.product.name
}, {
  key: 'createdTime',
  title: 'page.price.table.column.date'
}]

export default (props: Props) => {
  const { items: totalItems } = props;
  const [currentPage, setCurrentPage] = useState(1);
  const items = take(drop(totalItems, (currentPage - 1) * PAGE_SIZE), PAGE_SIZE);

  const dataSource = items.map(item => ({
    ...item,
    priceLabel: formatPricingLabel(item.currency, item.unit_amount, item.recurring),
    createdTime: formatCreatedTime(parseInt(item.created))
  }));

  const pagination = {
    total: totalItems.length,
    pageSize: PAGE_SIZE,
    currentPage
  };

  return (
    <div className="price-table--container">
      <TableHeader />
      <Table columns={cols} dataSource={dataSource} pagination={pagination} onPaging={setCurrentPage} />
    </div>
  )
}