import React from 'react';
import RadioInput from '../Form/RadioInput'
import CardButton from '../Form/CardButton';
import paymentElements from './ElementConfig';
import './ElementSubCategory.scss';

export default ({ isEdit, category, selectedElement, onChange }) => {
  const supportedElements = paymentElements.find(p => p.name === category).elements || [];
  return <div className="element-group">
    {supportedElements.map(({ label, name, icon }) => {
      return <CardButton name={'element-radio'} disabled={isEdit} label={label} value={name} selected={name === selectedElement} iconName={icon} onChange={onChange} />
    })}
  </div>
}