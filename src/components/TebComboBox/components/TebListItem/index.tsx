import React, { FC, useEffect, useState } from 'react';
import styles from './TebListItem.module.scss';
import { InputSize, TebComboBoxOption } from '../../../../utils/types';
import { TebCheckBox } from '../../../../../src/components';
import classNames from 'classnames';

export interface TebListItemProps {
  id: string;
  children: string;
  onClick?: (value: string) => void;
  tabIndex?: number;
  selectable?: boolean;
  selected?: boolean;
  onSelect?: (value: TebComboBoxOption) => void;
  style?: React.CSSProperties;
  size: InputSize;
}

export const TebListItem: FC<TebListItemProps> = ({
  id,
  children,
  onSelect,
  tabIndex,
  selected = false,
  selectable,
  style,
  size,
}) => {
  const [isSelected, setIsSelected] = useState<boolean>(selected);

  useEffect(() => setIsSelected(selected), [selected]);

  const selectOption = (): void => {
    setIsSelected(!isSelected);
    onSelect?.({ id, selected: !isSelected, label: children });
  };

  const handleClick = (e: React.MouseEvent<HTMLLIElement>): void => {
    if (selectable) {
      e.preventDefault();
      e.stopPropagation();
      selectOption();
    } else {
      onSelect?.({ id, selected: isSelected, label: children });
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLLIElement>): void => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleClick({
        ...e,
        preventDefault: () => {},
        stopPropagation: () => {},
      } as unknown as React.MouseEvent<HTMLLIElement>);
    }
  };

  return (
    <li
      id={id}
      tabIndex={tabIndex}
      onClick={handleClick}
      role="option"
      aria-checked={isSelected}
      className={classNames(styles.listItem, {
        [styles[`${size}`]]: size,
      })}
      style={style}
      onKeyDown={handleKeyDown}>
      {selectable && (
        <TebCheckBox checked={isSelected} onChange={selectOption} />
      )}
      {children}
    </li>
  );
}; 

