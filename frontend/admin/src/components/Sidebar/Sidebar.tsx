import React from 'react';
import { useTranslation } from "react-i18next";
import Icon from '../Icon';
import { isPremium } from '../../utils/permission';
import './Sidebar.scss';

export default () => {
  const showUpgrade = !isPremium();
  const { t } = useTranslation();

  return (
    <div className="sidebar">
      <div className="section feature">
        <div className={showUpgrade ? "feature-license": "feature-license premium"}>
          {showUpgrade? <>
            <article>{t('page.sidebar.section.feature.desc')}</article>
            <a className="button-upgrade" href="/wp-admin/admin.php?page=stripe-express-pricing#/">{t('page.sidebar.section.feature.button.upgrade.premium')}</a>
          </>
          : <span>Conguations! You are under premium version!</span>
          }
        </div>
        <ul>
          <li><label><Icon glyph="icon-seleted" />{t('page.sidebar.section.feature.item0')}</label></li>
          <li><label><Icon glyph="icon-seleted" />{t('page.sidebar.section.feature.item5')}</label></li>
          <li><label><Icon glyph="icon-seleted" />{t('page.sidebar.section.feature.item6')}</label></li>
          <li><label><Icon glyph="icon-seleted" />{t('page.sidebar.section.feature.item1')}</label></li>
          <li><label><Icon glyph="icon-seleted" />{t('page.sidebar.section.feature.item2')}</label></li>
          <li><label><Icon glyph="icon-seleted" />{t('page.sidebar.section.feature.item3')}</label></li>
          <li><label><Icon glyph="icon-seleted" />{t('page.sidebar.section.feature.item4')}</label></li>
        </ul>
      </div>
      <div className="section resources">
        <a href="https://itstripe.com/demo" target="_blank">{t('page.sidebar.section.resources.demo')}</a>
        <a href="https://docs.itstripe.com/" target="_blank">{t('page.sidebar.section.resources.doc')}</a>
        <a href="https://docs.itstripe.com/tutorial/create-element/" target="_blank">{t('page.sidebar.section.resources.quickstart')}</a>
      </div>
      <div className="section tip">
        {t('page.sidebar.section.tip.desc1')} <span className="star">★★★★★</span> {t('page.sidebar.section.tip.desc2')} <a href="https://wordpress.org/plugins/wp-stripe-express/" target="_blank">WordPress.org</a> - {t('page.sidebar.section.tip.desc3')}!
    </div>
    </div>)
};