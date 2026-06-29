import React, { FC } from 'react';
import { Icon } from 'tebicons';
import classNames from 'classnames';
import styles from './TebRichHeader.module.scss';
import { TebLogo } from '../../icons';
import { HeaderVariant } from '../../utils/types';
import { TebRichHeaderProps } from '../../utils/props';

const TebRichHeader: FC<TebRichHeaderProps> = ({
  variant,
  primaryTitle,
  secondaryTitle,
  centerSlot,
  infoLabel,
  primaryIcon,
  secondaryIcon,
  onPrimaryAction,
  onSecondaryAction,
}) => {
  const isFilled = variant === HeaderVariant.filled;
  const iconColor = isFilled ? '#fff' : '#2d2926';

  const renderIcon = (
    name: string,
    onClick: (event: React.MouseEvent<HTMLOrSVGElement>) => void,
  ) => (
    <Icon
      name={name}
      width={24}
      height={24}
      onClick={onClick}
      style={{ color: iconColor, marginLeft: '16px' }}
    />
  );

  return (
    <div
      className={classNames(styles.container, {
        [styles.shadow]: variant === HeaderVariant.shadowed,
        [styles.filled]: variant === HeaderVariant.filled,
      })}>
      <div className={styles.titleGroup}>
        <TebLogo />
        {primaryTitle && <div className={styles.primary}>{primaryTitle}</div>}
        {secondaryTitle && (
          <>
            <hr style={{ height: '24px' }} />
            <div className={styles.secondary}>{secondaryTitle}</div>
          </>
        )}
      </div>
      {centerSlot && <div className={styles.centerSlot}>{centerSlot}</div>}
      <div className={styles.infoGroup}>
        {infoLabel && <div className={
styles.info
}>{infoLabel}</div>}
        {!!primaryIcon && renderIcon(primaryIcon, onPrimaryAction)}
        {!!secondaryIcon && renderIcon(secondaryIcon, onSecondaryAction)}
      </div>
    </div>
  );
};
export default TebRichHeader; 