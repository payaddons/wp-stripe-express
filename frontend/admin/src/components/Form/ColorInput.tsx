import React, { useState } from 'react';
import { SketchPicker } from 'react-color';
import PreviewColor from '../PreviewColor';

const popover = {
  position: 'absolute',
  zIndex: '2',
}
const cover = {
  position: 'fixed',
  top: '0px',
  right: '0px',
  bottom: '0px',
  left: '0px',
}

export default ({ name, value, form, ...rest }) => {
  const [colorPickerVisiable, setColorPickerVisiable] = useState(false);
  const [color, setColor] = useState(value || '#fff');

  return (<div style={{display: 'inline-block'}}>
    <PreviewColor color={value} onClick={() => setColorPickerVisiable(true)}/>
    <input name={name} value={value} {...rest} type="text" />
    { colorPickerVisiable ? <div style={popover as any}>
      <div style={cover as any} onClick={() => {
        setColorPickerVisiable(false);
        form.setFieldValue(name, color);
      }} />
      <SketchPicker color={color} onChange={({ hex }) => setColor(hex)} />
    </div> : null}
  </div>);
}