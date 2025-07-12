import React, { useState, useCallback } from 'react';
import { useTranslation, Trans } from "react-i18next";
import {
  fetchDemo,
  saveSetting,
  createElement,
  createDemoPage,
  generateDemoPage,
} from '../../services';
import Modal from '../Modal/Modal';
import './ImportDemo.scss';
import CheckedSVG from '../../images/check-solid-white.svg';

const CheckedIcon = () => {
  return (
    <span className="checkbox-icon"><img src={CheckedSVG} /></span>
  )
}

const SuccessNotification = ({ url, t }) => {
  return (<span>{t('page.demo.import.section.create.demo.success')} <a href={url} target="_blank">{url}</a></span>)
}

const Toggle = ({ id, checked, onChange }) => {
  const handleOnChange = useCallback((e) => {
    onChange(e.target.checked);
  }, [onChange]);
  return (
    <div className="ui-toggle">
      <input type="checkbox" id={id} checked={checked} onChange={handleOnChange} /><label htmlFor={id}><div></div></label>
    </div>)
}

export default () => {
  const role = window.wp_stripe_setting.role;
  const { t } = useTranslation();
  const [confirmVisible, setConfirmVisible] = useState(false);
  const [enableSetting, setEnableSetting] = useState(true);
  const [enableElements, setEnableElements] = useState(true);
  const [enableDemoPage, setEnableDemoPage] = useState(true);
  const [enableSettingSuccess, setEnableSettingSuccess] = useState(false);
  const [enableElementsSuccess, setEnableElementsSuccess] = useState(false);
  const [enableDemoPageSuccess, setEnableDemoPageSuccess] = useState(false);
  const [demoUrl, setDemoUrl] = useState('');
  const handleSetEnableElements = (flag) => {
    setEnableElements(flag)
    setEnableDemoPage(flag);
  }
  const handleSetEnableDemoPage = (flag) => {
    flag && setEnableElements(flag)
    setEnableDemoPage(flag);
  }

  const handleImportButtonClick = () => {
    enableSetting ? setConfirmVisible(true) : handleImport();
  }

  const handleConfirmClick = () => {
    setConfirmVisible(false);
    handleImport();
  }

  const handleConfirmCancel = () => setConfirmVisible(false);

  let newElements = [];

  const handleImport = useCallback(async () => {
    const { setting, elements } = await fetchDemo(role);
    if (enableSetting) {
      await saveSetting(setting);
      setEnableSettingSuccess(true);
    }
    if (enableElements) {
      const createElementAsync = async (element) => {
        const elementID = await createElement(element);
        return {
          id: elementID,
          ...element,
        }
      }
      newElements = await Promise.all(elements.map(createElementAsync));
      setEnableElementsSuccess(true);
    }
    if (enableDemoPage && newElements.length) {
      const pageContent = await generateDemoPage({ elements: newElements, role});
      const pageUrl = await createDemoPage(pageContent);
      setDemoUrl(pageUrl);
      setEnableDemoPageSuccess(true);
    }
  }, [enableSetting, enableElements, enableDemoPage]);

  const enableImportButton = enableSetting || enableElements || enableDemoPage;
  return (
    <div className="page-section import-demo-section">
      <div className="import-demo-section-header">
        <h2>{t('page.demo.import.header.title')}</h2>
        <p>{t('page.demo.import.header.tip')}</p>
      </div>
      <div className="import-demo-section-content">
        <label className="section-item" htmlFor="setting">
          <div className="section-item-title">
            <h3>{t('page.demo.import.section.setting.title')}</h3>
            <span>{t('page.demo.import.section.setting.desc')}</span>
            <span>&nbsp;&nbsp;<Trans i18nKey="page.demo.import.section.setting.caution" components={{ bold: <strong /> }} /></span>
          </div>
          <div className="section-item-action">
            {enableSettingSuccess ? <CheckedIcon /> : <Toggle id="setting" checked={enableSetting} onChange={setEnableSetting} />}
          </div>
        </label>
        <label className="section-item" htmlFor="elements">
          <div className="section-item-title">
            <h3>{t('page.demo.import.section.elements.title')}</h3>
            <span>{t('page.demo.import.section.elements.desc')}</span>
            <div><Trans i18nKey="page.demo.import.section.elements.caution" components={{ bold: <strong /> }} /></div>
          </div>
          <div className="section-item-action">
            {enableElementsSuccess ? <CheckedIcon /> : <Toggle id="elements" checked={enableElements} onChange={handleSetEnableElements} />}
          </div>
        </label>
        <label className="section-item" htmlFor="demopage">
          <div className="section-item-title">
            <h3>{t('page.demo.import.section.create.demo.title')}</h3>
            <div>{t('page.demo.import.section.create.demo.desc')}</div>
          </div>
          <div className="section-item-action">
            {enableDemoPageSuccess ? <CheckedIcon /> : <Toggle id="demopage" checked={enableDemoPage} onChange={handleSetEnableDemoPage} />}
          </div>
        </label>
      </div>
      <div className="import-demo-section-footer">
        <Modal show={confirmVisible} showClose={false}
          onCancel={handleConfirmCancel}
          onConfirm={handleConfirmClick}
        >
          <span>{t('page.demo.import.confirmation.desc')}</span>
        </Modal>
        <span>{demoUrl && <SuccessNotification url={demoUrl} t={t} />}</span>
        <button onClick={handleImportButtonClick} disabled={!enableImportButton} className="button button-primary">
          {t('global.button.import')}
        </button>
      </div>
    </div>
  );
};