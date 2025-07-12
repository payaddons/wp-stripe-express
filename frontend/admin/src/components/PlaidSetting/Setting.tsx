import * as React from 'react';
import * as Yup from 'yup';
import {
  Formik, Form
} from 'formik';
import { useTranslation } from "react-i18next";
import { NormalField, Input, Select, RadioGroup, Checkbox } from '../Form/ElementForm';
import { IPlaidSetting, PlaidEnv } from '../../types';
import './Setting.scss';

const initialValues = {
  env: PlaidEnv.SANDBOX,
  clientName: '',
  clientID: '',
  products: 'auth',
  secret: '',
};

const validation = Yup.object().shape({
  env: Yup.string().required(),
  clientName: Yup.string().max(30),
  clientID: Yup.string().required(),
  products: Yup.string().required(),
  secret: Yup.string().required(),
});

interface Props {
  setting: IPlaidSetting,
  onSave: (setting: IPlaidSetting) => void,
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
                <tr><td><a target="_blank" href="https://dashboard.plaid.com/team/keys">{t("page.setting.plaid.viewKeys")}</a></td></tr>
                <NormalField name="env" label={t("page.setting.plaid.env")} required component={RadioGroup} tooltip={t('page.setting.plaid.env.tooltip')} data={[
                  {label: t("page.setting.plaid.env.sandbox"), value: PlaidEnv.SANDBOX},
                  {label: t("page.setting.plaid.env.dev"), value: PlaidEnv.DEVELOPMENT},
                  {label: t("page.setting.plaid.env.prod"), value: PlaidEnv.PRODUCTION}
                ]}/>
                <NormalField name="clientName" label={t("page.setting.plaid.clientName")} component={Input} tooltip={t('page.setting.plaid.clientName.tooltip')}/>
                <NormalField name="clientID" label={t("page.setting.plaid.clientId")} required component={Input} tooltip={t('page.setting.plaid.clientId.tooltip')}/>
                <NormalField name="secret" label={t("page.setting.plaid.secret")} required component={Input} tooltip={t('page.setting.plaid.secret.tooltip')}/>
                <NormalField name="products" label={t("page.setting.plaid.products")}>
                  {({ field }) => {
                    return <>
                      <input type="text" className="regular-text" value={values.products} {...field} />
                      <br />
                      <span>Possible values (make sure the product list is same as you specied products list in Plaid dashboard): 
                      <br />
                      <strong>assets, auth, employment, identity, income_verification, identity_verification, investments, liabilities, payment_initiation, standing_orders, transactions, transfer, signal</strong></span>
                    </>
                  }}
                </NormalField>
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