import React from 'react';
import clsx from 'clsx';
import styles from './Button.module.css';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline';
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  className, 
  variant = 'primary', 
  ...props 
}) => {
  return (
    <button 
      className={clsx(styles.button, variant === 'outline' && styles.outline, className)} 
      {...props}
    >
      {children}
    </button>
  );
};