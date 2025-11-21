import React from 'react';
import styles from './index.module.css';

interface CardMenuItem {
  id: string;
  title: string;
  description?: string;
  icon?: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
}

interface CardMenuProps {
  items: CardMenuItem[];
  columns?: number;
}

export const CardMenu: React.FC<CardMenuProps> = ({ 
  items, 
  columns = 3
}) => {
  const gridStyle = {
    gridTemplateColumns: `repeat(${columns}, 1fr)`,
  };
  
  const handleItemClick = (item: CardMenuItem) => {
    if (!item.disabled && item.onClick) {
      item.onClick();
    }
  };

  return (
    <div className={styles.cardMenu} style={gridStyle}>
      {items.map((item) => (
        <div 
          key={item.id} 
          className={`${styles.cardMenuItem} ${item.disabled ? styles.disabled : ''}`}
          onClick={() => handleItemClick(item)}
        >
          {item.icon && <div className={styles.icon}>{item.icon}</div>}
          <div className={styles.content}>
            <h3 className={styles.title}>{item.title}</h3>
            {item.description && <p className={styles.description}>{item.description}</p>}
          </div>
        </div>
      ))}
    </div>
  );
};