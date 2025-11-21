import React from 'react';
import styles from './index.module.css';

interface MenuItem {
  id: string;
  label: string;
  href?: string;
  onClick?: () => void;
}

interface MenuProps {
  items: MenuItem[];
  activeItemId?: string;
  vertical?: boolean;
}

export const Menu: React.FC<MenuProps> = ({ 
  items, 
  activeItemId,
  vertical = false
}) => {
  const menuClasses = `${styles.menu} ${vertical ? styles.vertical : styles.horizontal}`;
  
  const handleItemClick = (item: MenuItem) => {
    if (item.onClick) {
      item.onClick();
    }
  };

  return (
    <nav className={menuClasses}>
      <ul className={styles.menuList}>
        {items.map((item) => (
          <li 
            key={item.id} 
            className={`${styles.menuItem} ${activeItemId === item.id ? styles.active : ''}`}
          >
            {item.href ? (
              <a 
                href={item.href} 
                className={styles.menuLink}
                onClick={(e) => {
                  if (item.onClick) {
                    e.preventDefault();
                    item.onClick();
                  }
                }}
              >
                {item.label}
              </a>
            ) : (
              <button 
                className={styles.menuButton}
                onClick={() => handleItemClick(item)}
              >
                {item.label}
              </button>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
};