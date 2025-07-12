import React from 'react';
import './Tooltip.scss';

export default ({content}) => {
  return (
    <span className="icon-tooltip">
      <i className="dashicons dashicons-editor-help" />
      <div id="tooltip" className="bottom">
        <div className="tooltip-arrow"></div>
        <div className="tooltip-label">{content}</div>
      </div>
    </span>)
};