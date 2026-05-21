import React, { forwardRef } from 'react';
import { IconButton } from '@mui/material';
import { handleEvent } from '../../utils/events';
export interface TebIconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  id?: string;
  tabIndex?: number;
  icon: React.ReactElement;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  disabled?: boolean;
  shouldPropagate?: boolean;
  shouldPrevent?: boolean;
  style?: React.CSSProperties;
}
const TebIconButton = forwardRef<HTMLButtonElement, TebIconButtonProps>(
  (
    {
      id = '',
      tabIndex = -1,
      icon,
      onClick,
      disabled,
      shouldPropagate = true,
      shouldPrevent = true,
      style,
    },
    ref,
  ) => {
    const handleClick = (e: React.MouseEvent<HTMLButtonElement>): void => {
      handleEvent(e, shouldPropagate, shouldPrevent);
      onClick?.(e);
    };

    return (
      <IconButton
        id={id}
        tabIndex={tabIndex}
        onClick={handleClick}
        disabled={disabled}
        sx={style}
        ref={ref}>
        {React.cloneElement(icon, {
          filledColor: disabled ? 'disabled' : 'inherit',
        })}
      </IconButton>
    );
  },
);
export default TebIconButton; 