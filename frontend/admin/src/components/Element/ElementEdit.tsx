import React, { useState } from 'react';
import { useHistory } from "react-router-dom";
import { useTranslation } from 'react-i18next';
import { connect } from 'react-redux';
import isEmpty from 'lodash/isEmpty';
import has from 'lodash/has';
import ElementCategory from './ElementCategory';
import ElementSubCategory from './ElementSubCategory';
import getElementFormConfig from './ElementFormConfig';
import ElementForm from '../Form/ElementForm';
import BreadCrumb from '../BreadCrumb/BreadCrumb';
import loadOneTimeConfig from './Fields/OneTimeFields';
import { getElements, getCategoryByElementName, ELEMENT_TYPE, ELEMENT_CATEGORY } from './ElementConfig';
import { IElement } from '../../types';
import './ElementEdit.scss';

interface Props {
  item: IElement,
  createElement: (element: IElement) => void,
  updateElement: (element: IElement) => void,
}

const convertItemFromServer = (item) => {
  const formattedItem = item && {
    ...item,
    paymentConfig: JSON.parse(item.paymentConfig),
  };

  // convert from object to array
  const metadata = formattedItem && formattedItem.paymentConfig.metadata;
  if(metadata) {
    formattedItem.paymentConfig.metadata = Object.keys(metadata).map(key => ({
      key: key,
      value: metadata[key],
    }));
  }

  return formattedItem;
}

const Element: React.FC<Props> = ({ item, createElement, updateElement }) => {
  const { t } = useTranslation();
  const history = useHistory();
  const ElementFormConfig = getElementFormConfig();
  
  const formattedItem = convertItemFromServer(item);
  const defaultCategory = formattedItem && getCategoryByElementName(formattedItem.type) || ELEMENT_CATEGORY.ONE_TIME;
  const defaultElement = formattedItem && formattedItem.type || ELEMENT_TYPE.ONE_TIME_BUTTON;
  const [category, setSelectedCategory] = useState(defaultCategory);
  const [element, setSelectedElement] = useState(defaultElement);
  const [usePrice, setUserPrice] = useState(false);

  let { defaultValues, fields, validation } = ElementFormConfig[category][element]
  
  if(usePrice || (category === ELEMENT_CATEGORY.ONE_TIME && has(formattedItem, 'paymentConfig.item.price'))) {
    const { OneTimePriceConfig } = loadOneTimeConfig();
    fields = OneTimePriceConfig.fields
    validation = OneTimePriceConfig.validation
    defaultValues = OneTimePriceConfig.defaultValues
  }
  
  const isEdit = !!formattedItem;
  const initialValues = Object.assign(defaultValues, formattedItem && formattedItem.paymentConfig || {});
  
  const handleCategoryChange = (c) => {
    setSelectedCategory(c);
    setUserPrice(false);
    const selectedElements = getElements(c);  
    if(selectedElements.length > 0) {
      setSelectedElement(selectedElements[0].name);
    }
  }
  const handleSubmit = async (values) => {
    if(!isEmpty(values.metadata)) {
      // convert array to object
      values.metadata = values.metadata.reduce((pre, curr) => {
        pre[curr.key] = curr.value;
        return pre;
      }, {});
    }
    const newItem: IElement = {
      type: element,
      paymentConfig: JSON.stringify(values)
    };
    if (item) {
      newItem.id = item.id;
      await updateElement(newItem);
    }
    else {
      await createElement(newItem);
    }
    history.goBack();
  };
  return (
    <div className="element-section">
      <div className="edit-content">
        <BreadCrumb currentPath={isEdit ? 'edit' : 'create'} />
        <div className="header">
          <table className="form-table">
            <tbody>
              <tr>
                <th>{t('page.element.create.category')}</th>
                <td><ElementCategory isEdit={isEdit} selectedCategory={category} onChange={handleCategoryChange} /></td>
              </tr>
              <tr>
                <th>{t('page.element.create.elementType')}</th>
                <td><ElementSubCategory isEdit={isEdit} category={category} selectedElement={element} onChange={setSelectedElement} /></td>
                </tr>
            </tbody>
          </table>
        </div>
        { ELEMENT_TYPE.ONE_TIME_BUTTON === element && !isEdit && (<div>
          <table className="form-table">
            <tbody>
              <tr>
                <th>
                  {t('page.element.form.switchPrice.label')}
                </th>
                <td>
                  <input
                    type="checkbox"
                    checked={usePrice}
                    onChange={() => setUserPrice(!usePrice)} />
                    <a style={{marginLeft: '10px'}} href="https://stripe.com/docs/billing/prices-guide" target="_blank" rel="noopener noreferrer">
                      {t("page.element.form.priceID.help.label")}
                    </a>
                  </td>
              </tr>
            </tbody>
          </table>
        </div>)}
        <div className="element-form">
          <ElementForm isEdit={isEdit} initialValues={initialValues} fields={fields} validation={validation} onSubmit={handleSubmit} />
        </div>
      </div>
    </div>
  );
}

export default connect((state: any) => ({
  currency: state.setting.currency,
}), null)(Element);