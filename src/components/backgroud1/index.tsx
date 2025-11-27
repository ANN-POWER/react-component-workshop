// Background1.tsx
import styles from './index.module.css';

interface Background1Props {
  variant?: 'horizontal' | 'vertical' | 'square';
  size?: 'small' | 'medium' | 'large';
  children: React.ReactNode;
}

export const Background1: React.FC<Background1Props> = ({
  variant = 'horizontal',
  size = 'medium',
  children
}) => {
  const containerClasses = [
    styles.background1,
    styles[variant],
    styles[size]
  ].join(' ');

  return <div className={containerClasses}>{children}</div>;
};