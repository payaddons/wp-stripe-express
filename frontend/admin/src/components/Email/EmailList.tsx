import Tooltip from '../Tooltip/Tooltip';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import EmailCommonForm from './EmailCommonForm';
import { getEmails } from '../../services';
import { Link } from 'react-router-dom';
import Tag, { TagStatus } from '../Tag/Tag';

export default () => {
  const { t } = useTranslation();
  const [emails, setEmails] = useState(null);

  useEffect(() => {
    const loadEmails = async () => {
      const { list } = await getEmails();
      setEmails(list);
    };
    loadEmails();
  }, []);
  return (
    <div className="email-list--container">
      <EmailCommonForm />
      <h3>{t('page.email.section.list.title')}</h3>
      <table id="email-list" className="wp-list-table widefat fixed striped">
        <thead>
          <tr>
            <th scope="col">{t('page.email.table.column.email')}</th>
            <th scope="col">{t('page.email.table.column.type')}</th>
            <th scope="col">{t('page.email.table.column.recipient')}</th>
            <th scope="col"></th>
          </tr>
        </thead>
        <tbody>
          {emails && emails.length > 0 ? (
            emails.map(email => (
              <tr key={email.name}>
                <td scope="row">
                  <div className="email-name">
                    <Tag status={email.enabled ? TagStatus.LightGreen : TagStatus.LightRed} label={email.enabled ? 'enable' : 'disabled'} />
                    <span className="name">{email.name}</span>
                    {email.description && <Tooltip content={email.description} />}
                  </div>
                </td>
                <td scope="row">{email.type}</td>
                <td>{email.recipients}</td>
                <td>
                  <Link to={`emails/${email.id}/edit`} className="button muted-button">{t('page.email.table.column.action.manage')}</Link>
                </td>
              </tr>
            ))
          ) : (
              <tr>
                <td colSpan={4}>{t('page.element.table.no.record')}</td>
              </tr>
            )}
        </tbody>
      </table>
    </div>
  )
}