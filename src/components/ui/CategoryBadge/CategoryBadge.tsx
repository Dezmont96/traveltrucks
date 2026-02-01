import React from 'react';
import { Icon } from '../Icon';
import styles from './CategoryBadge.module.css';
import clsx from 'clsx';

interface CategoryBadgeProps {
  iconId: string;
  title: string;
}

export const CategoryBadge: React.FC<CategoryBadgeProps> = ({ iconId, title }) => {
  const isStrokeIcon = ['icon-lucide_microwave', 'icon-gas', 'icon-water'].includes(iconId);

  return (
    <div className={styles.badge}>
      <Icon 
        id={iconId} 
        width={20} 
        height={20} 
        className={clsx(styles.icon, isStrokeIcon && styles.strokeIcon)} 
      />
      <span>{title}</span>
    </div>
  );
};