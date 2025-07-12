import React from 'react';
import classnames from 'classnames';
import './Tag.scss';

export enum TagStatus {
  Green = 'green',
  Red = 'red',
  Orange = 'orange',
  Blue = 'blue',
  Purple = 'purple',
  Dark = 'dark',
  Grey = 'grey',
  LightGreen = 'light-green',
  LightRed = 'light-red',
  LightOrange = 'light-orange',
  LightBlue = 'light-blue',
}

export enum TagSize {
  SM = 'tag-sm',
  XS = 'tag-xs',
}

export default ({ label, status = TagStatus.Dark, size = TagSize.SM }) => {
  return (
    <div className={classnames('tag', status, size)}>
      <span className="tag-text">{label}</span>
    </div>
  );
};