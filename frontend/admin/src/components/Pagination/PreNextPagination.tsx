import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import './PreNextPagination.scss';

const PAGE_SIZE = 10;

interface Props {
  total: number;
  pageSize?: number;
  currentPage?: number;
  onPreClicked?: (pageNumber: number) => void;
  onNextClicked?: (pageNumber: number) => void;
}

export default ({ total, pageSize, currentPage, onPreClicked, onNextClicked }: Props) => {
  const { t } = useTranslation();
  const totalPage = Math.ceil(total / (pageSize || PAGE_SIZE));
  const hasNext = currentPage < totalPage;
  const hasPre = currentPage > 1;

  return (<div className="pagination-prenext">
        <span><strong>{total}</strong> results</span>
        <div>
          <input type="button" className="button" onClick={() => onPreClicked(currentPage - 1)} disabled={!hasPre} value={t("global.button.previous") as string} />
          <input type="button" className="button" onClick={() => onNextClicked(currentPage + 1)} disabled={!hasNext} value={t("global.button.next") as string} />
        </div>
  </div>);
};