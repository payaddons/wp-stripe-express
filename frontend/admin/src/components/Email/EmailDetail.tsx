import { NormalField, Checkbox, Input, Select } from '../../components/Form/ElementForm';
import { Form, Formik } from 'formik';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import * as Yup from 'yup';
import { getEmail, saveEmail, sendTestEmail } from '../../services';
import store from '../../redux/configureStore';
import EmailEditor from '../TextEditor/TextEditor';
import { useHistory } from 'react-router-dom';
import Tooltip from '../Tooltip/Tooltip';
import { placeholderOptions } from '../TextEditor/Placeholder';

const validation = Yup.object().shape({
  id: Yup.string().required(),
  enabled: Yup.bool().required(),
  recipients: Yup.string().required(),
  subject: Yup.string().required(),
  headerText: Yup.string().required(),
  type: Yup.string().required(),
  htmlContent: Yup.string().required(),
});

const EmailSetting = ({ id }) => {
  const history = useHistory();
  const { t } = useTranslation();
  const [email, setEmail] = useState(null);
  useEffect(() => {
    const loadEmail = async () => {
      const email = await getEmail(id);
      setEmail(email);
    };
    loadEmail();
  }, [id]);
  if (!email) return null;

  const sendTest = async (id) => {
    const result = await sendTestEmail(id, null);
    result? store.dispatch({
      type: 'SHOW_ALERT',
      alertType: 'success',
      message: 'Sent Successfully!',
    }) : store.dispatch({
      type: 'SHOW_ALERT',
      alertType: 'error',
      message: 'Sent Failed, please check the email setting.',
    });
  };

  return (<Formik
    onSubmit={async (values) => {
      await saveEmail(values);
      history.goBack();
    }}
    validationSchema={validation}
    initialValues={email}
    enableReinitialize
  >
    {({ errors, handleReset, dirty, setFieldValue, handleSubmit, isSubmitting, values }) => {
      return (<Form className="email-form">
        <h3>{email.name}</h3>
        <span>{email.description}</span>
        <div className="tips">Avaiable placeholders: {placeholderOptions.map(p => p.value).join(', ')}</div>
        <table className="form-table">
          <tbody>
            <input name="id" hidden />
            <NormalField name="enabled" label={t('page.email.form.enable.label')} component={Checkbox} tooltip={t('page.email.form.enable.tip')}/>
            {email.recipients === 'customer' ? null : <NormalField name="recipients" label={t('page.email.form.recipient.label')} component={Input} tooltip={t('page.email.form.recipient.tip')} />}
            <NormalField name="subject" label={t('page.email.form.subject.label')} component={Input} tooltip={t('page.email.form.subject.tip')} />
            <NormalField name="headerText" label={t('page.email.form.header.label')} component={Input} tooltip={t('page.email.form.header.tip')} />
            <NormalField name="type" label={t('page.email.form.type.label')} component={Select} data={[
              // { label: 'Plain Text', value: 'text' },
              { label: 'HTML', value: 'html' },
            ]} tooltip={t('page.email.form.type.tip')} />
            <NormalField name="htmlContent" label={'Template'}>
              {({ field }) => {
                return <EmailEditor htmlContent={email.htmlContent} onContentStateChange={(contentState) => {
                  setFieldValue('htmlContent', contentState.htmlContent);
                }} />
              }}
            </NormalField>
            <tr className="form-footer">
              <td></td>
              <td>
                <div className="footer-buttons">
                  <div className="left">
                    <input type="button" className="button" onClick={() => sendTest(email.id)} value={t('page.email.table.column.action.test') as string} />
                    <Tooltip content={t('page.email.table.column.action.test.tip') as string} />
                  </div>
                  <div>
                    <input type="button" className="button" onClick={handleReset} disabled={!dirty || isSubmitting} value={t("global.button.reset") as string} />
                    <input type="button" className="button-primary" onClick={handleSubmit as any} disabled={isSubmitting} value={t("global.button.submit") as string} />
                  </div>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </Form>);
    }}
  </Formik>);
}

export default EmailSetting;