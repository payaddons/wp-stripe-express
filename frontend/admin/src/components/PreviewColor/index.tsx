import React from 'react';

interface Props {
  color: string,
  onClick?: () => void
}

export default ({ color, onClick }: Props) => {
  const previewColor = {
    width: '36px',
    height: '14px',
    borderRadius: '2px',
    background: `${color}`,
  };
  const swatch = {
    padding: '5px',
    background: '#fff',
    borderRadius: '1px',
    boxShadow: '0 0 0 1px rgba(0,0,0,.1)',
    display: 'inline-block',
    marginRight: '10px',
    verticalAlign: 'middle'
  };
  if(onClick) {
    swatch.cursor = 'pointer'
  }

  return (
  <div style={swatch} onClick={onClick}>
    <div style={previewColor} />
  </div>);
}