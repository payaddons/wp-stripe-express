import React, { useState, useEffect } from 'react';
import { Formik, Form, FieldArray, Field, useFormikContext } from 'formik';
import { useTranslation } from 'react-i18next';
import { connect } from 'react-redux';
import isEmpty from 'lodash/isEmpty';
import get from 'lodash/get';
import PreviewColor from '../PreviewColor';
import themes from '../../consts/Themes';
import Icon from '../Icon';
import Tooltip from '../Tooltip/Tooltip';
import PriceSelector from '../Prices/PriceSelector';
import MoneyInput from './MoneyInput';
import './ElementForm.scss';
import { isArray } from 'lodash';

const Textarea = (props) => {
  return <textarea {...props} className="regular-text"></textarea>
}
export const Input = (props) => {
  return <input {...props} type="text" className="regular-text" />;
};

export const Email = (props) => {
  return <input {...props} type="email" className="regular-text" />;
};

const Number = (props) => {
  return <input {...props} type="number" className="regular-text" />;
};
const UrlInput = (props) => {
  return <input {...props} type="url" className="regular-text" />;
};
const Amount = connect((state) => ({
  currency: state.setting.currency,
}), null)((props) => {
  const {
    values: { enableAmountField, currency },
    touched,
    setFieldValue,
  } = useFormikContext();

  // react with enableAmount field.
  useEffect(() => {
    if (enableAmountField) {
      setFieldValue(props.name, 0);
    }
  }, [enableAmountField, touched.enableAmountField, setFieldValue, props.name]);
  // set default currency if empty.
  useEffect(() => {
    setFieldValue('currency', currency || props.currency);
  }, [currency]);
  const handleCurrencyChange = (value) => {
    setFieldValue('currency', value);
  }
  const actualCurrency = currency || props.currency || 'usd';

  return <MoneyInput {...props} disabled={enableAmountField} currency={actualCurrency} onCurrencyChange={handleCurrencyChange} />;
});
export const Checkbox = (props) => {
  return <input
    name={props.name}
    type="checkbox"
    checked={props.value}
    onChange={props.onChange} />;
};
const CheckboxGroup = connect((state) => ({
  currency: state.setting.currency,
}), null)((props) => {
  const { name, data, dataFunc, currency } = props;
  let source = data;
  if (typeof dataFunc === 'function') {
    source = dataFunc({ currency })
  }
  return (
    <span className="checkbox-group" role="group" aria-labelledby="checkbox-group">
      {source.map(({ label, value }) => {
        return <label key={value}>
          <Field type="checkbox" name={name} value={value} />{label}
        </label>
      })}
    </span>
  )
});

export const RadioGroup = (props) => {
  const { name, data } = props;
  return (
    <span className="checkbox-group" role="group" aria-labelledby="checkbox-group">
      {data.map(({ label, value }) => {
        return <label key={value}>
          <Field type="radio" name={name} value={value} />{label}
        </label>
      })}
    </span>
  )
}

export const Select = (props) => {
  const { value, data, ...rest } = props;
  const options = data.map(({ label, value }) => <option key={value} value={value}> {label} </option>);
  const selectOptions = [...options];
  return (
    <div className='dropdown'>
      <select value={value} {...rest}>
        {
          selectOptions
        }
      </select>
    </div>
  );
}
export const ThemeSelector = connect((state) => ({
  theme: state.setting.theme,
}), null)((props) => {
  const {
    setFieldValue,
  } = useFormikContext();
  const { name, value, theme: defaultTheme, ...rest } = props;
  const currentTheme = value || defaultTheme;
  const selectedTheme = themes.find(t => t.value === currentTheme) || themes[0];
  
  useEffect(() => {
    !value && setFieldValue(name, selectedTheme.value);
  }, [ ]);

  return <div className="theme-field">
    <Select data={themes} value={selectedTheme.value} {...rest} />
    <PreviewColor color={selectedTheme.color} />
  </div>
})

const MetadataArrayField = (props) => {
  const { t } = useTranslation();
  const { values, errors } = useFormikContext();
  return <FieldArray {...props}>
    {({ insert, remove, push }) => (
      <div className="multi-items">
        {!isEmpty(values.metadata) && isArray(values.metadata) &&
          values.metadata.map((item, index) => (
            <div className="row" key={index}>
              <NormalItemField name={`metadata.${index}.key`} placeholder={t('page.element.form.metadata.key.label')} style={{ width: '5em' }} component={Input} />
              <NormalItemField name={`metadata.${index}.value`} placeholder={t('page.element.form.metadata.value.label')} style={{ width: '20em' }} component={Input} />
              <Icon glyph="icon-minus-circle-fill" onClick={() => remove(index)} />
            </div>
          ))}
        <div className="row">
          <Icon glyph="icon-plus-circle-fill" onClick={() => push({ key: '', value: '' })} />
        </div>
      </div>
    )}
  </FieldArray>
}

const InputArrayField = (props) => {
  const { values, errors } = useFormikContext();
  const { name, placeholder, field = 'text' } = props;
  const list = get(values, name) || [];
  return (
    <FieldArray {...props}>
      {({ insert, remove, push }) => (<div className="multi-items">
        {list.map((item, index) => (
          <div className="row" key={index}>
            <NormalItemField name={`${name}.${index}`} component={FieldMapping[field]} placeholder={placeholder} />
            <Icon glyph="icon-minus-circle-fill" onClick={() => remove(index)} />
          </div>
        ))}
        <div className="row">
          <Icon glyph="icon-plus-circle-fill" onClick={() => push('')} />
        </div>
      </div>
      )}
    </FieldArray>);
}

const NormalItemField = (props) => {
  const { name, component: Comp, ...rest } = props;
  return (
    <Field name={name}>
      {({
        field,
        form,
        meta,
      }) => (
        <div className={meta.touched && meta.error ? "form-required form-invalid" : ""}>
          <Comp {...rest} {...field} form={form} />
        </div>
      )}
    </Field>
  );
};

export const NormalField = (props) => {
  const { name, label, tooltip, required, component: Comp, ...rest } = props;
  const { t } = useTranslation();
  const isArrayField = Comp === MetadataArrayField || Comp === InputArrayField || Comp === PriceSelector;
  const hideErrorIconClass = isArrayField ? ' error-icon__hide' : '';
  return (
    <Field name={name}>
      {({
        field, // { name, value, onChange, onBlur }
        form, // also values, setXXXX, handleXXXX, dirty, isValid, status, etc.
        meta,
      }) => (
        <tr className={meta.touched && meta.error ? "form-required form-invalid" + hideErrorIconClass : ""}>
          <th>
            <label htmlFor={name} className={required ? 'required' : ''}>
              {label}
            </label>
            {tooltip && <Tooltip content={tooltip} />}
          </th>
          <td>
            {Comp ? <Comp id={name} {...rest} {...field} form={form} /> : props.children({ field, form })}
          </td>
        </tr>
      )}
    </Field>
  );
};

const FieldMapping = {
  'select': Select,
  'number': Number,
  'url': UrlInput,
  'amount': Amount,
  'theme': ThemeSelector,
  'text': Input,
  'checkbox': Checkbox,
  'checkboxgroup': CheckboxGroup,
  'textarea': Textarea,
  'priceselector': PriceSelector,
  'inputarrayfield': InputArrayField,
  'metadataarrayfield': MetadataArrayField,
}

interface Props {
  isEdit: boolean,
  currency: string,
  initialValues: any,
  fields: any[],
  validation: any,
  onSubmit: (values: any) => void
}

const ElementForm: React.FC<Props> = (props) => {
  const { initialValues, fields, validation, onSubmit, currency } = props;
  const renderFields = (inputs) => {
    return inputs.map(input => {
      const FieldComp = FieldMapping[input.type] || Input;
      return <NormalField {...input} component={FieldComp} />;
    });
  }

  const { t } = useTranslation();
  return (
    <div>
      <Formik
        onSubmit={onSubmit}
        validationSchema={validation}
        initialValues={initialValues}
        enableReinitialize
      >
        {({ errors, handleReset, dirty, isSubmitting, values }) => {
          return (
            <Form className="element-form">
              <table className="form-table">
                <tbody>
                  {renderFields(fields)}
                  <tr className="form-footer">
                    <th></th>
                    <td>
                      <input type="button" className="button" onClick={handleReset} disabled={!dirty || isSubmitting} value={t('global.button.reset') as string} />
                      <input type="submit" className="button-primary" disabled={isSubmitting} value={t('global.button.save') as string} />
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


export default connect((state) => ({
  currency: state.setting.currency,
}), null)(ElementForm);