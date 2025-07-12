import React from 'react';
import { Link } from "react-router-dom";
import { useTranslation } from 'react-i18next';

interface Route {
  path: string;
  breadcrumbName: string;
  children: Array<{
    path: string;
    breadcrumbName: string;
  }>;
};
// const routes = [
//   {
//     path: '/',
//     breadcrumbName: 'home',
//     children: [
//       {
//         path: '/elements',
//         breadcrumbName: 'Elements',
//         children: [
//           {
//             path: '/edit',
//             breadcrumbName: 'Edit',
//           },
//           {
//             path: '/create',
//             breadcrumbName: 'Create',
//           }
//         ]
//       },
//     ],
//   }
// ];

export default ({ currentPath }) => {
  const { t } = useTranslation();
  return (<nav aria-label="breadcrumb">
    <ol className="breadcrumb">
      <li className="breadcrumb-item">
        <Link to={`/`} >{t('page.home.title')}</Link>
      </li>
      <li className="breadcrumb-item">
        <Link to={`/elements`} >{t('page.elements.title')}</Link>
      </li>
      <li className="breadcrumb-item active" aria-current="page">{
        currentPath === 'create' ? t('global.button.create') : t('global.button.edit')
      }</li>
    </ol>
  </nav>);
}