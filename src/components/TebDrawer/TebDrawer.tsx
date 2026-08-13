import React, { useEffect, useRef, useState } from 'react';
import ReactDOM from 'react-dom';
import classNames from 'classnames';

import styles from './TebDrawer.module.scss';
import { DrawerPosition, TebDrawerProps } from '../../utils';
import { useClickOutside } from '../../utils/hooks';

const TebDrawer: React.FC<TebDrawerProps> = ({
  id,
  open,
  defaultOpen = false,
  position = DrawerPosition.left,
  dismissable = true,
  onToggle,
  children,
  style,
  showHandle = true,
  handle,
  width,
  height,
  disablePortal = true,
  hasLayoutSpace = false,
}) => {
  const [drawerVisible, setDrawerVisible] = useState(open ?? defaultOpen);
  const drawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setDrawerVisible(open ?? false);
  }, [open]);

  const handleDrawerHandleClick = () => {
    setDrawerVisible(!drawerVisible);
    onToggle?.(!drawerVisible);
  };

  const drawerClasses = classNames(styles.drawer, styles[position], {
    [
styles.open
]: drawerVisible,
  });

  const handleClasses = classNames(styles.handle, {
    [styles.left]: position === 'left',
    [styles.right]: position === 'right',
    [
styles.top
]: position === 'top',
    [styles.bottom]: position === 'bottom',
  });

  const drawerStyles: React.CSSProperties = {
    width: width ?? '100%',
    height: height ?? '100%',
    ...style,
  };
  const handleOnKeyDown = (e: any) => {
    if (e.key === 'Backspace') {
      handleDrawerHandleClick();
    }
  };

  const drawerToggleElement = showHandle && (
    <div
      className={handleClasses}
      onClick={handleDrawerHandleClick}
      onKeyDown={handleOnKeyDown}>
      {handle ? (
        handle(() => setDrawerVisible(!drawerVisible))
      ) : (
        <span className={styles.defaultHandle}></span>
      )}
    </div>
  );

  const drawerInnerClasses = classNames(styles.content, {
    [styles.layoutSpace]: hasLayoutSpace,
  });

  const drawerElement = (
    <div id={id} ref={drawerRef} style={drawerStyles} className={drawerClasses}>
      {drawerToggleElement}
      <div className={drawerInnerClasses}>{children}</div>
    </div>
  );

  useClickOutside(
    [drawerRef],
    () => {
      setDrawerVisible(false);
    },
    drawerVisible && dismissable,
  );

  return disablePortal
    ? drawerElement
    : ReactDOM.createPortal(drawerElement, document.body);
};

export default TebDrawer; 

