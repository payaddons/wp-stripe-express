import * as React from 'react';
import * as Yup from 'yup';
import {
  Formik, Form
} from 'formik';
import { useTranslation } from "react-i18next";
import Icon from '../Icon';
import copyToClipboard from '../../utils/copyToClipboard';
import { ISetting } from '../../types';
import { SupportedCurrencyList } from '../../consts/Currency';
import locales from '../../consts/Locale';
import themes from '../../consts/Themes';
import { NormalField, Input, Select, RadioGroup, Checkbox, ThemeSelector } from '../Form/ElementForm';
import PreviewColor from '../PreviewColor';
import './Setting.scss';

const initialValues = {
  mode: 'test',
  testKey: '',
  testSecret: '',
  liveKey: '',
  liveSecret: '',
  currency: 'usd',
  successUrl: '',
  cancelUrl: '',
  webhook: '',
  webhookSecret: '',
  theme: '',
  debug: false,
  keepData: true,
};

const validation = Yup.object().shape({
  mode: Yup.string().required(),
  testKey: Yup.string().required(),
  testSecret: Yup.string().required(),
  currency: Yup.string().required(),
  successUrl: Yup.string().url().required(),
  cancelUrl: Yup.string().url().required(),
  debug: Yup.bool(),
  keepData: Yup.bool(),
});

interface Props {
  setting: ISetting,
  onSave: (setting: ISetting) => void,
}

const Setting = (props: Props) => {
  const { setting = initialValues, onSave } = props;
  const { t } = useTranslation();
  return (
    <div className="page-section setting--container">
      <Formik
        onSubmit={onSave}
        validationSchema={validation}
        initialValues={{ ...initialValues, ...setting }}
        enableReinitialize
      >
        {({ errors, handleReset, dirty, handleChange, handleSubmit, isSubmitting, values }) => {
          return (<Form className="element-form">
            <table className="form-table">
              <tbody>
                <NormalField name="mode" label={t("page.setting.form.mode.label")} required component={RadioGroup} tooltip={t('page.setting.form.mode.tooltip')} data={[{label: t("page.setting.form.mode.live"), value:'live'}, {label: t("page.setting.form.mode.test"), value:'test'}]}/>
                <NormalField name="testKey" label={t("page.setting.form.test.key")} required component={Input} placeholder={t('page.setting.form.test.key.placeholder')} tooltip={t('page.setting.form.test.key.tooltip')}/>
                <NormalField name="testSecret" label={t("page.setting.form.test.secret")} required component={Input} type="password" autoComplete="off" placeholder={t('page.setting.form.test.secret.placeholder')} tooltip={t('page.setting.form.test.secret.tooltip')}/>
                <NormalField name="liveKey" label={t("page.setting.form.live.key")} component={Input} placeholder={t('page.setting.form.live.key.placeholder')} tooltip={t('page.setting.form.live.key.tooltip')}/>
                <NormalField name="liveSecret" label={t("page.setting.form.live.secret")} component={Input} type="password" autoComplete="off" placeholder={t('page.setting.form.live.secret.placeholder')} tooltip={t('page.setting.form.live.secret.tooltip')}/>
                <NormalField name="currency" label={t("page.setting.form.currency")} required component={Select} data={SupportedCurrencyList.map(key => ({ value: key, label: key.toUpperCase() }))} tooltip={t('page.setting.form.currency.tooltip')}/>
                <tr>
                  <th><label>{t("page.setting.form.hook.label")}</label></th>
                  <td>
                    <label>{setting.webhook}
                      <Icon glyph="icon-file-copy" title={t("global.button.copy")} onClick={(e) => copyToClipboard(setting.webhook)} />
                      <br />({t("page.setting.form.hook.label.desc")})
                      <br /><a target="_blank" href="https://docs.itstripe.com/tutorial/setting-up-webhook/">{t("page.setting.form.hook.setup.more")}</a>
                    </label>
                  </td>
                </tr>
                <NormalField name="webhookSecret" label={t("page.setting.form.hook.secret")}>
                  {({ field }) => {
                    return <>
                      <input type="text" className="regular-text" value={values.webhookSecret} placeholder={t("page.setting.form.hook.secret.placeholder")} {...field} />
                      <br />({t("page.setting.form.hook.secret.label.desc")})
                      <br /><a target="_blank" href="https://stripe.com/docs/webhooks#signatures">{t("page.setting.form.hook.secret.more")}</a>
                    </>
                  }}
                </NormalField>
                <NormalField name="language" label={t("page.setting.form.locale")} component={Select} data={locales} tooltip={t('page.setting.form.locale.tooltip')}/>
                <NormalField name="debug" label={t("page.setting.form.debug.label")} component={Checkbox} tooltip={t('page.setting.form.debug.label.desc')}/>
                <NormalField name="keepData" label={t("page.setting.form.keepData.label")} component={Checkbox} tooltip={t('page.setting.form.keepData.desc')}/>
                <tr className="form-footer">
                  <td>
                    <input type="button" className="button" onClick={handleReset} disabled={!dirty || isSubmitting} value={t("global.button.reset") as string} />
                    <input type="button" className="button-primary" onClick={handleSubmit} disabled={isSubmitting} value={t("global.button.submit") as string} />
                  </td>
                </tr>
              </tbody>
            </table>
          </Form>);
        }}
      </Formik>
    </div>
  );
}

export default Setting;