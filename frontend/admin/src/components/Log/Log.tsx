import isEmpty from 'lodash/isEmpty';
import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { getLogs, getLog } from '../../services';
import './Log.scss';

const Log = () => {
  const { t } = useTranslation();
  const [logs, setLogs] = useState([]);
  const [selectedLog, setSelectedLog] = useState('');
  const [logContent, setLogContent] = useState('');
  const loadLogContent = async (fileName) => {
    const { content } = await getLog(fileName.replace('.log', ''));
    setLogContent(content);
    setSelectedLog(fileName);
  };
  useEffect(() => {
    const loadLogs = async () => {
      const { list } = await getLogs();
      setLogs(list);
      if(!isEmpty(list)) {
        loadLogContent(list[0]);
      }
    };
    loadLogs();
  }, []);
  if(isEmpty(logs)) {
    return <div className="page-section not-found">{t('page.log.not.found')}</div>
  }
  return (
    <div className="page-section log--container">
      <div className="log-header">
        <select name="log" value={selectedLog} onChange={(e) => loadLogContent(e.target.value)}>
          {logs.map(log => {
            return <option key={log} value={log}>{log}</option>;
          })}
        </select>
      </div>
      <div className="log-content">
        {logContent}
      </div>
    </div>
  );
}

export default Log;