import React from "react";
import isFunction from "lodash/isFunction";
import { Column } from "./Table";

export const TableRow = ({ data, cols }) => {
  return (
    <tr>
      {cols.map((col: Column) => {
        return (
          <td>
            {isFunction(col.renderer) ? col.renderer(data) : data[col.key]}
          </td>
        );
      })}
    </tr>
  );
};

export const EmptyTableRow = ({ cols }) => {
  return (
    <tr>
      <td colSpan={cols.length}>No record</td>
    </tr>
  );
};

export default TableRow;
