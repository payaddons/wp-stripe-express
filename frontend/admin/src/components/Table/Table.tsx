import React from "react";
import classNames from "classnames";
import TableHeader from "./TableHeader";
import TableRow, { EmptyTableRow } from "./TableRow";
import PreNextPagination from "../Pagination/PreNextPagination";

export interface Record {
  [key: string]: string | number;
}

export interface Column {
  renderer?: (data: Record) => React.ReactNode;
  sorted?: "ASC" | "DESC" | false;
  style?: React.CSSProperties;
  classes?: string,
  title?: string;
  key?: string;
}

export interface Pagination {
  total: number;
  currentPage?: number;
  style?: React.CSSProperties;
}

export interface Props {
  columns: Column[];
  className?: string;
  dataSource?: Record[];
  pagination?: Pagination;
  onSort?: (data: { column: string; order: "ASC" | "DESC" }) => void;
  onPaging?: (currentPage: number) => void;
}


const Table = (props: Props) => {
  const { columns, dataSource, className, pagination, onPaging } = props;

  const tableClasses = classNames(
    "wp-list-table",
    "widefat",
    "striped",
    "fixed",
    className
  );

  return (
    <div className="table-container--fixed">
      <table role="table" className={tableClasses}>
        <TableHeader cols={columns} />
        <tbody>
          {
            dataSource && dataSource.length > 0 ? (
              dataSource.map((d: Record, index: number) => (
                <TableRow
                  key={index}
                  data={d}
                  cols={columns}
                />
              ))
            ) : <EmptyTableRow cols={columns} />
          }
        </tbody>
      </table>
      <PreNextPagination {...pagination} onPreClicked={onPaging}  onNextClicked={onPaging} />
    </div>
  );
};

export default Table;
