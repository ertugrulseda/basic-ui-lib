import React from 'react';
import styles from './TebRadioButton.module.scss';
import classNames from 'classnames';
import { TebRadioButtonProps } from '../../utils';

const TebRadioButton: React.FC<TebRadioButtonProps> = ({
  id,
  name,
  label,
  tabIndex,
  checked = false,
  error = false,
  disabled = false,
  readonly = false,
  style,
  onChange,
}) => {
  const handleSelection = () => {
    if (disabled || readonly || checked) return;
    onChange?.(true);
  };

  const handleWrapperClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const tag = (e.target as HTMLElement).tagName;
    if (tag === 'INPUT' || tag === 'LABEL') return;
    handleSelection();
  };

  const handleInputChange = () => {
    handleSelection();
  };

  const containerClasses = classNames(styles.radioContainer, {
    [styles.checked]: checked,
    [styles.error]: error,
    [styles.disabled]: disabled,
    [styles.readonly]: readonly,
  });

  return (
    <div
      className={styles.radioWrapper}
      tabIndex={tabIndex}
      style={style}
      onClick={handleWrapperClick}>
      <div className={containerClasses} />

      <div className={
styles.radio
}>
        <input
          type="radio"
          id={id}
          name={name}
          checked={checked}
          disabled={disabled}
          onChange={handleInputChange}
        />
      </div>

      <label htmlFor={id}>{label}</label>
    </div>
  );
};

TebRadioButton.displayName = 'TebRadioButton';

export default TebRadioButton; 