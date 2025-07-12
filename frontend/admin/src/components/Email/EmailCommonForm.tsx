import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Formik, Form,
} from 'formik';
import * as Yup from 'yup';
import { NormalField, Input, Email, Checkbox } from '../Form/ElementForm';
import ColorInput from '../Form/ColorInput';
import { getEmailSetting, saveEmailSetting } from '../../services';
import store from '../../redux/configureStore';

const HexColorRegex = /^#([0-9a-f]{3}){1,2}$/i;

const validation = Yup.object().shape({
  fromName: Yup.string().required().max(100),
  fromEmail: Yup.string().email().required(),
  baseColor: Yup.string().matches(HexColorRegex).required(),
  textColor: Yup.string().matches(HexColorRegex).required(),
  backgroundColor: Yup.string().matches(HexColorRegex).required(),
  bodyBackgroundColor: Yup.string().matches(HexColorRegex).required(),
  enableCustom: Yup.boolean(),
});

const EmailForm = () => {
  const { t } = useTranslation();
  const [email, setEmail] = useState(null);
  useEffect(() => {
    const loadEmail = async () => {
      const email = await getEmailSetting();
      setEmail(email);
    };
    loadEmail();
  }, []);
  if (!email) return null;
  return (<Formik
    onSubmit={async (values) => {
      await saveEmailSetting(values);
      store.dispatch({
        type: 'SHOW_ALERT',
        alertType: 'success',
        message: 'Save Successfully!',
      });
    }}
    validationSchema={validation}
    initialValues={email}
    enableReinitialize
  >
    {({ errors, handleReset, dirty, handleChange, handleSubmit, isSubmitting, values }) => {
      return (<Form className="email-form">
        <table className="form-table">
          <tbody>
            <h3>{t('page.email.section.sender.title')}</h3>
            <NormalField name="fromName" label={t('page.email.form.sender.fromName.label')} component={Input} tooltip={t('page.email.form.sender.fromName.tip')} />
            <NormalField name="fromEmail" label={t('page.email.form.sender.fromEmail.label')} component={Email} tooltip={t('page.email.form.sender.fromEmail.tip')} />
            <h3>{t('page.email.section.style.title')}</h3>
            <NormalField name="baseColor" label={t('page.email.form.style.basecolor')} component={ColorInput} tooltip={t('page.email.form.style.basecolor.tip')} />
            <NormalField name="backgroundColor" label={t('page.email.form.style.bgcolor')} component={ColorInput} tooltip={t('page.email.form.style.bgcolor.tip')} />
            <NormalField name="bodyBackgroundColor" label={t('page.email.form.style.bodybgcolor')} component={ColorInput} tooltip={t('page.email.form.style.bodybgcolor.tip')} />
            <NormalField name="textColor" label={t('page.email.form.style.bodytextcolor')} component={ColorInput} tooltip={t('page.email.form.style.bodytextcolor.tip')} />
            <NormalField name="enableCustom" label={t("page.email.form.advanced.enable.custom.label")}>
              {({ field }) => {
                return <>
                  <input type="checkbox" checked={values.enableCustom} {...field} />
                  <span dangerouslySetInnerHTML={{ __html: t("page.email.form.advanced.enable.custom.tip") }} />
                </>
              }}
            </NormalField>
            <tr className="form-footer">
              <td>
                <input type="button" className="button" onClick={handleReset} disabled={!dirty || isSubmitting} value={t("global.button.reset") as string} />
                <input type="button" className="button-primary" onClick={handleSubmit as any} disabled={isSubmitting} value={t("global.button.submit") as string} />
              </td>
            </tr>
          </tbody>
        </table>
      </Form>);
    }}
  </Formik>);
}

export default EmailForm;