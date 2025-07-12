import React from 'react';
import Pagination from "react-js-pagination";
import './Pagination.scss';

interface Props {
  totalCount: number;
  pageSize?: number;
  totalPages?: number;
  currentPage?: number;
  onPageChanged?: (currentPage: number) => void;
}

export default ({ totalCount, pageSize = 10, currentPage = 1, onPageChanged }: Props) => {
  const totalPage = Math.ceil(totalCount / pageSize);
  if(totalPage === 1) return null;

  return (<div className="pagination-container">
        <Pagination
          activePage={currentPage}
          itemsCountPerPage={pageSize}
          totalItemsCount={totalCount}
          pageRangeDisplayed={5}
          onChange={onPageChanged}
        />
  </div>);
};
// export default ({ totalRecords, pageSize = 10, currentPage = 1 }: Props) => {
//   const totalPage = Math.ceil(totalRecords / pageSize);
//   const pageStrLength = totalPage.toString().length;
//   return (
//     <div className="tablenav-pages">
//       <span className="displaying-num"> {totalRecords} items</span>
//       <span className="pagination-links">
//         <span className="tablenav-pages-navspan button disabled" aria-hidden="true">«</span>
//         <span className="tablenav-pages-navspan button disabled" aria-hidden="true">‹</span>
//         <span className="paging-input">
//           <label htmlFor="current-page-selector" className="screen-reader-text">Current Page</label>
//           <input className="current-page" id="current-page-selector" type="text" name="paged" value={currentPage} size={pageStrLength} aria-describedby="table-paging" />
//           <span className="tablenav-paging-text"> of <span className="total-pages">{totalPage}</span></span></span>
//           <a className="next-page button">
//             <span className="screen-reader-text">Next page</span>
//             <span aria-hidden="true">›</span>
//           </a>
//           <span className="tablenav-pages-navspan button disabled" aria-hidden="true">»</span>
//         </span>
//     </div>
//   );
// };