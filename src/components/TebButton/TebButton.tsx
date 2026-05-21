import classNames from 'classnames';
import React, { FC } from 'react';
import styles from './TebButton.module.scss';
import { InputSize, ButtonVariant, ButtonType } from '../../utils';
import { Icon } from 'tebicons';
import { TebButtonProps } from '../../utils/props';

const LARGE_ICON = 32;
const DEFAULT_ICON = 24;
const SMALL_ICON = 16;

const TebButton: FC<TebButtonProps> = ({
  size = InputSize.medium,
  variant = ButtonVariant.primary,
  id,
  tabIndex,
  disabled,
  type = ButtonType.button,
  destructive,
  form,
  style,
  shouldPropagate = true,
  shouldPrevent = true,
  children,
  iconName,
  loading: externalLoading,
  onClick,
}) => {
  const [internalLoading, setInternalLoading] = React.useState(false);

  const propagate = (event: React.UIEvent, enabled: boolean): void => {
    enabled && event.stopPropagation();
  };
  const preventAction = (event: React.UIEvent, enabled: boolean): void => {
    enabled && event.preventDefault();
  };

  const handleEvent = (e: React.UIEvent): void => {
    propagate(e, shouldPropagate);
    preventAction(e, shouldPrevent);
  };

  const handleClick = async (
    e: React.MouseEvent<HTMLButtonElement>,
  ): Promise<void> => {
    handleEvent(e);
    const result = onClick?.(e);

    if (result && typeof (result as Promise<void>).then === 'function') {
      try {
        setInternalLoading(true);
        await result;
      } finally {
        setInternalLoading(false);
      }
    }
  };

  const classes = classNames(styles.button, {
    [styles.icon]: !!iconName,
    [styles.disabled]: disabled,
    [styles.destructive]: destructive,
    [styles[`${variant}`]]: variant,
    [styles[`${size}`]]: size,
  });

  const iconSize = {
    [InputSize.large]: LARGE_ICON,
    [InputSize.small]: SMALL_ICON,
    [InputSize.medium]: DEFAULT_ICON,
  };

  const isLoading = externalLoading ?? internalLoading;

  return (
    <button
      id={id}
      tabIndex={tabIndex}
      disabled={disabled}
      type={type}
      form={form}
      style={style}
      className={classes}
      onClick={handleClick}>
      {iconName && (
        <Icon
          name={iconName}
          width={`${iconSize[size]}px`}
          height={`${iconSize[size]}px`}
          style={{ zIndex: 1 }}
        />
      )}
      {children && (
        <div className={styles.children}>
          {isLoading ? (
            <div className={styles.spinner}>
              <span />
            </div>
          ) : (
            children
          )}
        </div>
      )}
    </button>
  );
};
export default TebButton; 