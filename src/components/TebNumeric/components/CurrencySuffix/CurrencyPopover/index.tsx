import React, { FC, useEffect, useState } from 'react';
import styles from './CurrencyPopover.module.scss';
import { createPortal } from 'react-dom';
import classNames from 'classnames';

interface CurrencyPopoverProps {
  id?: string;
  disablePortal?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactElement;
  dimmed?: boolean;
  shadowed?: boolean;
}

const CurrencyPopover: FC<CurrencyPopoverProps> = ({
  id,
  style,
  children,
  dimmed,
  shadowed,
  disablePortal,
}) => {
  const [domReady, setDomReady] = useState<boolean>(false);

  useEffect(() => {
    setDomReady(true);
  }, []);

  const classes = classNames(styles.popover, {
    [styles.hasShadow]: shadowed,
    [styles.hasDimShadow]: dimmed,
  });

  const renderPopover = (elem: React.ReactElement) => {
    return !disablePortal ? elem : createPortal(elem, document.body);
  };

  return domReady
    ? renderPopover(
        <div id={id} className={classes} style={{ ...style }}>
          {children}
        </div>,
      )
    : null;
};

export default CurrencyPopover; 