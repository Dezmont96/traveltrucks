import React from 'react';
import { IconProps } from '@/types';

export const Icon: React.FC<IconProps> = ({ id, className, width = 20, height = 20 }) => {
  return (
    <svg className={className} width={width} height={height} aria-hidden="true">
      <use href={`/sprite.svg#${id}`} />
    </svg>
  );
};