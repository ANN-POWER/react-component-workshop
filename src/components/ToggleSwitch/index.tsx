import React from 'react';
import styles from './index.module.css';

export interface ToggleSwitchProps {
  /*   当前模式，true 为 3D，false 为 2D   */
  is3D: boolean;
  /*切换回调函数   */
  onToggle: (is3D: boolean) => void;
  /**
   * 是否禁用
   */
  disabled?: boolean;
  /**
   * 自定义类名
   */
  className?: string;
  /**
   * 子组件内容
   */
  children?: React.ReactNode;
}

const ToggleSwitch: React.FC<ToggleSwitchProps> = ({
  is3D,
  onToggle,
  disabled = false,
  className = '',
  children,
}) => {
  const handleToggle2D = () => {
    if (!disabled) {
      onToggle(false);
    }
  };

  const handleToggle3D = () => {
    if (!disabled) {
      onToggle(true);
    }
  };

  return (
    <div className={`${styles.toggleContainer} ${className}`}>
      {children && <div className={styles.customContent}>{children}</div>}
      <button
        type="button"
        className={`${styles.toggleButton} ${styles.toggle2D} ${!is3D ? styles.active : ''
          } ${disabled ? styles.disabled : ''}`}
        onClick={handleToggle2D}
        disabled={disabled}
        aria-pressed={!is3D}
        aria-label="切换到2D模式"
      >
        2D
      </button>
      <button
        type="button"
        className={`${styles.toggleButton} ${styles.toggle3D} ${is3D ? styles.active : ''
          } ${disabled ? styles.disabled : ''}`}
        onClick={handleToggle3D}
        disabled={disabled}
        aria-pressed={is3D}
        aria-label="切换到3D模式"
      >
        3D
      </button>
    </div>
  );
};

export default ToggleSwitch;