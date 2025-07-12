import React, { useState } from 'react';

const ConfigSetter = ({ json, onChange }): React.ReactNode => {
  const handleChange = (e) => {
    onChange(JSON.parse(e.target.value));
  };
  return (
    <div
      id="config-setter"
      className="form-group"
      style={{
        position: 'absolute',
        right: '0px',
        top: '0px',
        bottom: '0px',
        width: '300px',
        paddingRight: '20px',
      }}
    >
      <textarea
        style={{ width: '100%', height: '100%' }}
        value={JSON.stringify(json, null, 2)}
        onChange={handleChange}
      />
    </div>
  );
};

export const WrapperConfigSetter = (Component) => {
  return (props) => {
    const [config, setConfig] = useState(props);
    return (
      <>
        <Component {...config} />
        <ConfigSetter json={config} onChange={setConfig} />
      </>
    );
  };
};
