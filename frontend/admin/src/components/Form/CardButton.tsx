import React from 'react';
import classNames from 'classnames';
import './CardButton.scss';
import { ElementIcon } from '../Icon';

const CardButton = ({ name, label, value, selected, iconName, onChange, ...rest }) => {
  const id = name + value;

  const cls = classNames(
    'card-button',
    { 'card-button--selected': selected },
  )
  return (
    <button id={id} className={cls} onClick={() => onChange(value)} {...rest}>
      { iconName && <ElementIcon name={iconName} /> }
      <span>{label}</span>
    </button>
  );
};

export default CardButton;