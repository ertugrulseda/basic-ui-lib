import React, { FC } from 'react';
import classNames from 'classnames';
import styles from './TebCard.module.scss';
import { TebCardProps } from '../../utils/props';
import { CardVariant } from '../../utils/types';

const TebCard: FC<TebCardProps> = ({
  title,
  width,
  height,
  actions,
  children,
  hasDefaultOverflow = true,
  disableVerticalScroll = false,
  disableHorizontalScroll = false,
  variant = CardVariant.regular,
}) => {
  const containerClasses = classNames(styles.card, {
    [styles[variant]]: variant,
  });

  const childClasses = classNames(styles.children, {
    [styles[variant]]: variant,
    [styles.hasDefaultOverflow]: hasDefaultOverflow,
    [styles.disableVerticalScroll]: disableVerticalScroll,
    [styles.disableHorizontalScroll]: disableHorizontalScroll,
  });

  return (
    <div className={containerClasses} style={{ width, height }}>
      {title && <div className={styles.title}>{title}</div>}
      {children && <div className={childClasses}>{children}</div>}
      {actions && <div className={styles.actions}>{actions}</div>}
    </div>
  );
};

export default TebCard; 