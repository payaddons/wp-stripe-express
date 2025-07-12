import React from 'react';
import iconMap from '../assets/icon-map';

interface Props {
  name: string;
  size?: number | string;
  color?: string;
}

const Icon = ({ name, size, color, ...rest }: Props) => {
  const Icon = iconMap[name];
  return <Icon color={color} style={{ width: size, height: size }} {...rest} />;
};

export default Icon;
