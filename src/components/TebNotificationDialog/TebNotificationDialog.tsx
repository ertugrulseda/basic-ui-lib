import React, { FC, useState, useEffect } from 'react';
import { Icon } from 'tebicons';
import Draggable from 'react-draggable';

import styles from './TebNotificationDialog.module.scss';
import { TebNotificationDialogProps } from '../../utils/props';
import TebButton from '../TebButton';
import { InputSize, ButtonVariant, ButtonType } from '../../utils';

const TebNotificationDialog: FC<TebNotificationDialogProps> = ({
  id,
  open = true,
  type,
  title,
  width,
  height,
  children,
  draggable,
  closeable = true,
  hideBackdrop = true,
  primaryActionLabel,
  secondaryActionLabel,
  onPrimaryAction,
  onSecondaryAction,
  onClose,
}) => {
  const [visible, setVisible] = useState<boolean>(open);

  useEffect(() => {
    setVisible(open);
  }, [open]);

  const handleClose = () => {
    setVisible(false);
    onClose?.(false);
  };

  const dialogStyles = {
    ...(width && {
      '--teb-notification-dialog-width': `${width}${typeof width === 'number' ? 'px' : ''}`,
    }),
    ...(height && {
      '--teb-notification-dialog-height': `${height}${typeof height === 'number' ? 'px' : ''}`,
    }),
  } as React.CSSProperties;

  const dialogIcons = {
    info: 'circle-info',
    error: 'circle-minus',
    prompt: 'circle-question',
    success: 'circle-check',
    warning: 'circle-warning',
    terminate: 'circle-close',
  };

  const iconStyles = {
    typeIcon: { marginRight: '10px', padding: '0 2px' },
    closeIcon: { marginLeft: 'auto', color: '#D5D4D4' },
  };

  return (
    <>
      {visible && (
        <div className={styles.dialogWrapper} id={id}>
          {!hideBackdrop && <div className={styles.backdrop} />}
          <Draggable disabled={!draggable}>
            <div className={styles.dialog} style={dialogStyles}>
              {title && (
                <div className={styles.title}>
                  {title}
                  {closeable && (
                    <Icon
                      onClick={handleClose}
                      style={iconStyles['closeIcon']}
                      name="close"
                      width={24}
                      height={24}
                    />
                  )}
                </div>
              )}
              {children && (
                <div className={styles.children}>
                  {type && (
                    <Icon
                      name={dialogIcons[type]}
                      width={20}
                      height={20}
                      style={iconStyles['typeIcon']}
                    />
                  )}
                  {children}
                </div>
              )}
              {
                <div className={styles.actions}>
                  {secondaryActionLabel && (
                    <TebButton
                      variant={ButtonVariant.text}
                      size={InputSize.medium}
                      destructive
                      type={ButtonType.button}
                      onClick={onSecondaryAction}>
                      {secondaryActionLabel}
                    </TebButton>
                  )}
                  {primaryActionLabel && (
                    <TebButton
                      variant={ButtonVariant.primary}
                      size={InputSize.medium}
                      type={ButtonType.button}
                      onClick={onPrimaryAction}>
                      {primaryActionLabel}
                    </TebButton>
                  )}
                </div>
              }
            </div>
          </Draggable>
        </div>
      )}
    </>
  );
};
export default TebNotificationDialog;