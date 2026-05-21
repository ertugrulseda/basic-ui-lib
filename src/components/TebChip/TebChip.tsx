import React, { useState } from 'react';
import classNames from 'classnames';
import styles from './TebChip.module.scss';
import { TebChipProps } from '../../utils';
import { Icon } from 'tebicons';

const TebChip: React.FC<TebChipProps> = ({
  label,
  variant = 'default',
  onDelete,
  onClick,
  id,
  size = 'medium',
  tabIndex,
  editable,
}) => {
  const [isEditing, setIsEditing] = useState(false);

  const isInteractive = Boolean(onClick);
  const isDeletable = Boolean(onDelete);
  const isClickable = isInteractive;

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    onDelete?.();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onClick?.();
    }
  };

  const handleDoubleClick = () => {
    if (editable) {
      setIsEditing(true);
    }
  };

  const chipClasses = !isEditing
    ? classNames(styles.chip, styles[size], {
        [styles.active]: variant === 'selected',
        [styles.clickable]: isClickable,
      })
    : undefined;
  const handleBlur = () => {
    setIsEditing(false);
  };
  return (
    <span
      id={id}
      className={chipClasses}
      onClick={!isEditing && isClickable ? onClick : undefined}
      role={!isEditing && isInteractive ? 'button' : undefined}
      tabIndex={
        !isEditing ? (tabIndex ?? (isClickable ? 0 : undefined)) : undefined
      }
      onKeyDown={!isEditing && isClickable ? handleKeyDown : undefined}
      onDoubleClick={handleDoubleClick}>
      <span
        className={editable ? undefined : styles.label}
        contentEditable={editable}
        suppressContentEditableWarning={true}
        onBlur={handleBlur}
        style={
          isEditing
            ? {
                outline: 'none',
                fontSize: '1.2rem',
              }
            : undefined
        }>
        {label}
      </span>
      {isDeletable && !isEditing && (
        <Icon name="close" width={16} height={16} onClick={handleDelete} />
      )}
    </span>
  );
};

export default TebChip; 