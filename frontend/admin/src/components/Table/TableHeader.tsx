import React from 'react';
import { useTranslation } from 'react-i18next';
import { Column } from './Table';

const TableHeaderCell = ({ col }: { col: Column}) => {
  const { t } = useTranslation();
  return <th scope="col" style={col.style} className={col.classes}>{t(col.title)}</th>
};

export default ({ cols }: { cols: Column[]}) => {
  return (<thead>
  <tr>
    {cols.map( (col: Column) => <TableHeaderCell key={col.key} col={col} />)}
  </tr>
</thead>);
};