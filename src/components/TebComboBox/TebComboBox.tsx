import React, { forwardRef, useState, useEffect, useRef, useMemo } from 'react';

import { Icon } from 'tebicons';
import { usePopper } from 'react-popper';
import { VirtualElement } from '@popperjs/core';

import classNames from 'classnames';
import styles from './TebComboBox.module.scss';

import { TebListItem } from './components';
import { TebChip, TebIconButton } from '../../components';
import { useClickOutside } from '../../utils/hooks';
import { TebComboBoxProps } from '../../utils/props';
import { TebComboBoxOption } from '../../utils/types';
import { textInputStyles, InputSize, isEqualArray } from '../../utils';

const DEFAULT_WIDTH = '100%';
const DEFAULT_MARGIN = 0;

const TebComboBox = forwardRef<HTMLInputElement, TebComboBoxProps>(
  (
    {
      id,
      name,
      value,
      options,
      multiple,
      disabled,
      tabIndex,
      placeholder,
      open = false,
      assistiveText = '',
      useChips = false,
      size = InputSize.medium,
      width = DEFAULT_WIDTH,
      margin = DEFAULT_MARGIN,
      error,
      onClear,
      onInputBlur,
      onInputChange,
    },
    ref,
  ) => {
    const [visible, setVisible] = useState<boolean>(open);
    const [selectedItems, setSelectedItems] =
      useState<TebComboBoxOption[]>(options);

    const [inputValue, setInputValue] = useState<string>(
      multiple
        ? options
            ?.filter((u) => u.selected)
            .map((u) => u.label)
            .join(',')
        : (value as TebComboBoxOption)?.label,
    );

    const previousSelectedItems = useRef<string>('');
    const previousOptionsRef = useRef<TebComboBoxOption[]>([]);

    const [referenceElement, setReferenceElement] = useState<
      Element | VirtualElement | null | undefined
    >(null);

    const [popperElement, setPopperElement] = useState<
      HTMLDivElement | null | undefined
    >(null);

    const containerRef = useRef<HTMLDivElement | null>(null);
    const buttonRef = useRef<HTMLButtonElement | null>(null);
    const listRef = useRef<HTMLDivElement | null>(null);

    const { attributes } = usePopper(referenceElement, popperElement, {
      modifiers: [
        {
          name: 'flip',
          options: {
            fallbackPlacements: ['top'],
          },
        },
      ],
    });

    if (useChips && !multiple) {
      console.warn(
        'useChips is only available when multiple is enabled. Ignoring useChips.',
      );
    }

    useClickOutside(
      [containerRef, buttonRef, listRef],
      () => {
        setVisible(false);
      },
      visible,
    );

    useEffect(() => {
      if (!disabled) {
        setVisible(open);
        popperElement?.focus();
      }
    }, [open]);

    useEffect(() => {
      !multiple && setInputValue(value?.label ?? '');
    }, [value]);

    useEffect(() => {
      const selected = options?.findIndex((opt) => opt.label === inputValue);

      if (!multiple && selected > 0) {
        (popperElement?.children.item(selected) as HTMLDivElement)?.focus();
      }
      (popperElement?.children.item(selected) as HTMLDivElement)?.focus();
    }, [visible]);

    useEffect(() => {
      const selected = selectedItems?.filter((u) => u.selected);
      const previousInput = multiple
        ? 
selected.map
((u) => u.label).join(',')
        : (value as TebComboBoxOption)?.label;

      if (previousInput !== inputValue) {
        setInputValue(previousInput);
      }

      const current = 
selected.map
((el) => el.label).join('|');

      if (previousSelectedItems.current !== current) {
        onInputChange?.(selected);
        previousSelectedItems.current = current;
      }
    }, [selectedItems]);

    useEffect(() => {
      if (!isEqualArray(previousOptionsRef.current, options)) {
        setSelectedItems(options);
        previousOptionsRef.current = options;
      }
    }, [options]);

    const handleMultipleSelect = (value: TebComboBoxOption): void => {
      const updated = 
selectedItems.map
((item) =>
        
item.id
 === 
value.id
 ? { ...item, selected: value.selected } : item,
      );
      setSelectedItems(updated);
    };

    const renderChips = () => {
      if (!multiple || !useChips) return null;
      const container = containerRef.current;
      if (!container) return null;

      const containerWidth = container.offsetWidth;
      let cumulativeWidth = 0;

      return selectedItems
        .filter((el) => el.selected)
        .map((item, index) => {
          const chipRef = React.createRef<HTMLDivElement>();

          const chip = (
            <span
              key={
item.id
 || index}
              ref={chipRef}
              className="chip"
              style={{ display: 'inline-block' }}>
              <TebChip
                key={index}
                label={item.label}
                size={'small'}
                onDelete={() => {
                  handleMultipleSelect(item);
                }}
              />
            </span>
          );

          setTimeout(() => {
            if (chipRef.current) {
              chipRef.current.style.display = 'inline-block';
              const chipWidth = chipRef.current.offsetWidth;
              cumulativeWidth += chipWidth;

              if (cumulativeWidth > containerWidth) {
                chipRef.current.style.display = 'none';
              }
            }
          }, 0);

          return chip;
        });
    };

    const toggleVisibility = (): void => {
      if (!disabled) {
        setVisible(!visible);
        visible && popperElement?.focus();
      }
    };

    const handleClear = (): void => {
      if (!multiple && !disabled) {
        setInputValue('');
        onClear?.();
      }
    };

    const handleItemSelect = (value: string | TebComboBoxOption): void => {
      if (multiple && typeof value === 'object') {
        handleMultipleSelect(value);
      } else {
        toggleVisibility();
        handleSingleSelect(value as TebComboBoxOption);
      }
    };

    const handleSingleSelect = (value: TebComboBoxOption): void => {
      setInputValue(value.label);
      toggleVisibility();
      onInputChange?.(value);
    };

    const classes = {
      input: classNames({
        [styles.hasValue]: inputValue?.length > 0 || visible,
        [styles.hasError]: error,
      }),
      container: classNames(styles.container, {
        [styles.hasError]: error,
        [styles.disabled]: disabled,
        [styles[`${size}`]]: size,
      }),
      wrapper: classNames(styles.wrapper, { [styles.disabled]: disabled }),
    };

    const { clearIcon, toggleIcon, helperIcon, popup } = textInputStyles(
      options?.length ?? 0,
    );

    const clearable = !multiple && inputValue?.length > 0;

    const LIST_ELEMENT_CONFIG = {
      small: { padding: '8px 16px', height: multiple ? 40 : 32, inset: 32 },
      medium: { padding: '12px 16px', height: multiple ? 48 : 40, inset: 40 },
      large: { padding: '12px 16px', height: 48, inset: 48 },
    } as const;

    const popperContainerStyle = {
      '--teb-combobox-item-count': options.length,
      '--teb-list-item-padding': `${LIST_ELEMENT_CONFIG[size].padding}`,
      '--teb-list-item-height': `${LIST_ELEMENT_CONFIG[size].height}px`,
      '--teb-combobox-popper-top-inset': `${LIST_ELEMENT_CONFIG[size].inset}px`,
    };

    const renderedList = useMemo(() => {
      const element = (
        <div
          id="popper"
          className={styles.popperParent}
          style={popperContainerStyle as React.CSSProperties}
          ref={(el: HTMLDivElement) => {
            setPopperElement(el);
            listRef.current = el;
          }}>
          <ul style={popup} {...attributes.popper} role="listbox">
            {
selectedItems.map
((el, index) => {
              const { id, label } = el;
              return (
                label && (
                  <TebListItem
                    id={
                      id ?? `combobox-item-${label.split('-').join()}-${index}`
                    }
                    style={
                      {
                        '--teb-list-item-border-top-radius':
                          index === 0 ? '6px' : '0',
                        '--teb-list-item-border-bottom-radius':
                          index === options.length - 1 ? '6px' : '0',
                      } as React.CSSProperties
                    }
                    size={size}
                    tabIndex={0}
                    key={`combo-option-${id}`}
                    selectable={multiple}
                    selected={el?.selected}
                    onSelect={handleItemSelect}>
                    {label}
                  </TebListItem>
                )
              );
            })}
          </ul>
        </div>
      );
      return element;
    }, [
      selectedItems,
      popup,
      attributes.popper,
      size,
      multiple,
      options.length,
    ]);

    const wrapperStyle = {
      '--teb-combobox-width': `${width}${typeof width === 'number' ? 'px' : ''}`,
      '--teb-combobox-margin': `${margin}${typeof margin === 'number' ? 'px' : ''}`,
    } as React.CSSProperties;

    return (
      <>
        <div
          className={classes.wrapper}
          id={`teb-input-wrapper-${id}`}
          style={wrapperStyle}>
          <div
            className={classes.container}
            onClick={toggleVisibility}
            ref={containerRef}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggleVisibility();
              }
            }}>
            <div className={styles.inputWrapper} ref={containerRef}>
              {renderChips()}
              <input
                id={id}
                name={name}
                className={classes.input}
                value={inputValue}
                tabIndex={tabIndex}
                type={!useChips || !multiple ? 'text' : 'hidden'}
                disabled={disabled}
                onBlur={onInputBlur}
                ref={(el) => {
                  setReferenceElement(el);
                  if (typeof ref === 'function') {
                    ref(el);
                  } else if (ref) {
                    ref.current = el;
                  }
                }}
                readOnly
              />
              <span className={styles.placeholder}>{placeholder}</span>
            </div>
            <div>
              {clearable && (
                <TebIconButton
                  disabled={disabled}
                  tabIndex={tabIndex + 1}
                  style={{
                    margin: clearIcon[size].margin,
                    padding: clearIcon[size].padding,
                  }}
                  icon={
                    <Icon
                      name={'close'}
                      style={{ fill: '#ABA9A8' }}
                      width={clearIcon[size].size}
                      height={clearIcon[size].size}
                    />
                  }
                  onClick={handleClear}
                />
              )}

              <TebIconButton
                tabIndex={tabIndex + 1}
                style={{ padding: toggleIcon[size].padding }}
                ref={buttonRef}
                icon={
                  <Icon
                    name={visible ? 'up' : 'down'}
                    style={{ fill: '#ABA9A8' }}
                    width={toggleIcon[size].size}
                    height={toggleIcon[size].size}
                  />
                }
                disabled={disabled}
                onClick={toggleVisibility}
              />
            </div>
          </div>
          {assistiveText && (
            <div className={styles.assistiveText}>
              <Icon
                name="circle-warning"
                width={helperIcon[size].size}
                height={helperIcon[size].size}
                style={{
                  margin: helperIcon[size].margin,
                  padding: helperIcon[size].padding,
                }}
              />
              {assistiveText}
            </div>
          )}
          {visible && renderedList}
        </div>
      </>
    );
  },
);
export default TebComboBox; 

