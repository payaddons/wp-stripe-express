import React, { useState } from 'react';
import { Link } from "react-router-dom";
import { useTranslation } from 'react-i18next';
import { connect } from 'react-redux';
import { formatCreatedTime, copyShortCode, copyPaymentLink } from '../../utils/common';
import { getElementLabel } from './ElementConfig';
import { formatPrice } from '../../utils/currency';
import { SHORT_CODE_TEMPLATE } from '../../consts/Template';
import { ELEMENT_TYPE } from './ElementConfig';
import Icon from '../Icon';
import Table from '../Table';
import take from 'lodash/take';
import drop from 'lodash/drop';
import './ElementTable.scss';

const PAGE_SIZE = 10;

interface Props {
  items: Array<{
    id: string,
    name: string,
    type: string,
    createAt: string,
  }>,
  currency: string,
  searchText: string,
  setSearchText: (text: string) => Promise<null>,
  onDelete: (id: string) => Promise<null>,
}

const TableHeader = ({ searchText, setSearchText }) => {
  const { t } = useTranslation();
  const [value, setValue] = useState(searchText);
  const handleSearch = (e) => {
    e.preventDefault();
    setSearchText(value.trim());
  };
  const handleChange = (e) => setValue(e.target.value);
  return <div className="table-header">
      <Link to="elements/add" className="button">{t("global.button.create")}</Link>
      <p className="search-box">
        <input type="search" value={value} onBlur={handleChange} onChange={handleChange} onKeyDown={(e) => e.keyCode === 13 && handleSearch(e)}/>
        <input type="button" className="button" value={t('global.button.search')} onClick={handleSearch}/>
      </p>
  </div>
}

const ActionCell = ({ id, onDelete }) => {
  const { t } = useTranslation();
  return (
    <><Link to={`elements/${id}/edit`} className="button muted-button">{t('global.button.edit')}</Link>
    &nbsp;&nbsp;
    <button className="button muted-button" onClick={() => onDelete(id)}>{t('global.button.delete')}</button>
  </>
  );
}

const ShortCodeCell = ({ id }) => {
  const { t } = useTranslation();
  return (
    <span className="code-span">
    {SHORT_CODE_TEMPLATE(id)}
    <Icon glyph="icon-file-copy" title={t('page.element.table.button.copy')} onClick={() => copyShortCode(id)}/>
  </span>
  );
}

const PaymentLinkCell = ({ id }) => {
  const { t } = useTranslation();
  return (
    <span className="code-span">
    {t('page.element.table.column.paymentLink')}
    <Icon glyph="icon-file-copy" title={t('page.element.table.button.copyLink')} onClick={() => copyPaymentLink(id)}/>
  </span>
  );
}


const formatAmount = (configStr, defaultCurrency) => {
  const config = JSON.parse(configStr);
  const currency = config.currency || defaultCurrency;
  if(config.amount) return formatPrice(config.amount, currency);
  if(config.item && config.item.amount ) return formatPrice(config.item.amount, currency);
  return '--';
};

const cols = [{
  key: 'code',
  title: 'page.element.table.column.shortcode',
  style: { width: '220px' }
}, {
  key: 'typeName',
  title: 'page.element.table.column.type',
}, {
  key: 'amount',
  title: 'page.element.table.column.amount',
}, {
  key: 'createdTime',
  title: 'page.element.table.column.date',
}, {
  key: 'action',
  title: 'page.element.table.column.action',
  style: { width: '120px' }
}]

export default connect((state: any, ownProps) => ({
  currency: state.setting.currency,
}), null)((props: Props) => {
  const { t } = useTranslation();
  const { items:totalItems, searchText, setSearchText, onDelete, currency } = props;
  const [currentPage, setCurrentPage] = useState(1);
  const items = take(drop(totalItems, (currentPage -1) * PAGE_SIZE), PAGE_SIZE);

  const actionColumn = cols.find(c => c.key === 'action');
  actionColumn.renderer = data => <ActionCell  id={data.id} onDelete={onDelete}/>;
  const codeColumn = cols.find(c => c.key === 'code');
  codeColumn.renderer = ( { id, type } ) => [
    ELEMENT_TYPE.ONE_TIME_LINK,
    ELEMENT_TYPE.CHECKOUT_RECURING_LINK
  ].includes(type) ? <PaymentLinkCell id={id} /> : <ShortCodeCell id={id} />;

  const dataSource = items.map(item => ({
    ...item,
    typeName: getElementLabel(item.type),
    amount: formatAmount(item.paymentConfig, currency),
    createdTime: formatCreatedTime(parseInt(item.createAt))
  }));

  const pagination = {
    total: totalItems.length,
    pageSize: PAGE_SIZE,
    currentPage
  }
  return (
    <div className="element-table--container">
      <TableHeader searchText={searchText} setSearchText={setSearchText} />
      <Table columns={cols} dataSource={dataSource} pagination={pagination} onPaging={setCurrentPage} />
    </div>
  )
});