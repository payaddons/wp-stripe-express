import React from 'react';
import RadioInput from '../Form/RadioInput';
import CardButton from '../Form/CardButton';
import './ElementCategory.scss';
import ElementConfig from './ElementConfig';

export default ({ isEdit, selectedCategory, onChange }) => {
  return (
    <div>
      <div className="category-list-container">
        {
          ElementConfig.map(item => {
            return <CardButton iconName={''} name={'element-category'} disabled={isEdit} label={item.label} value={item.name} selected={selectedCategory === item.name} onChange={onChange} />
          })
        }
      </div>
    </div>
  );
};