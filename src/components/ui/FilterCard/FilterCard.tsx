import React from 'react';
import clsx from 'clsx';
import { Icon } from '../Icon';
import styles from './FilterCard.module.css';

interface FilterCardProps {
  iconId: string;
  label: string;
  isActive?: boolean;
  onClick?: () => void;
}

export const FilterCard: React.FC<FilterCardProps> = ({ iconId, label, isActive, onClick }) => {
  return (
    <button 
      type="button"
      className={clsx(styles.filterCard, isActive && styles.active)}
      onClick={onClick}
    >
      <Icon id={iconId} width={32} height={32} className={styles.icon} />
      <span className={styles.text}>{label}</span>
    </button>
  );
};