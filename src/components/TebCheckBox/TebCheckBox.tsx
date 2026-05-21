import React, { useState, useEffect, type FC } from 'react';
import styles from './TebCheckbox.module.scss';
import classNames from 'classnames';
import { TebCheckBoxProps } from '../../utils/props';

const DEFAULT_MARGIN = 0;

const TebCheckBox: FC<TebCheckBoxProps> = ({
  id,
  name,
  tabIndex,
  disabled = false,
  checked = false,
  indeterminate = false,
  error = false,
  onChange,
  label,
  margin = DEFAULT_MARGIN,
}) => {
  const [isChecked, setIsChecked] = useState(checked);
  const [isDeterminate, setIsDeterminate] = useState(indeterminate);
  const [isError, setIsError] = useState(error);
  const [isDisabled, setIsDisabled] = useState(disabled);

  useEffect(() => setIsChecked(checked), [checked]);
  useEffect(() => setIsDeterminate(!indeterminate), [indeterminate]);
  useEffect(() => setIsError(error), [error]);
  useEffect(() => setIsDisabled(disabled), [disabled]);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
    if (!disabled) {
      const v = !isChecked;
      setIsChecked(v);
      setIsDeterminate(true);
    }
    onChange?.(event);
  };

  useEffect(() => setIsChecked(checked), [checked]);

  const classes = classNames(styles.checkbox, {
    [styles.checked]: isChecked,
    [styles.indeterminate]: !isDeterminate,
    [styles.error]: isError,
    [styles.disabled]: isDisabled,
  });

  const containerStyle = {
    '--teb-checkbox-margin': `${margin}${typeof margin === 'number' ? 'px' : ''}`,
  } as React.CSSProperties;

  return (
    <label className={styles.container} style={containerStyle}>
      <input
        id={id}
        name={name}
        tabIndex={tabIndex}
        type="checkbox"
        disabled={isDisabled}
        checked={isChecked}
        className={styles.input}
        onChange={handleChange}
      />
      <span className={classes} />
      {label && <span className={styles.label}>{label}</span>}
    </label>
  );
};
export default TebCheckBox; 