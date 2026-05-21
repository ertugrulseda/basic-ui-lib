import React, {
  forwardRef,
  useState,
  useEffect,
  useImperativeHandle,
  useRef,
  useCallback,
} from 'react';
import { Icon } from 'tebicons';
import styles from './tebInput.module.scss';
import classNames from 'classnames';
import { InputSize, InputType } from '../../utils';
import { mask } from '../../utils';
import { TebInputProps } from '../../utils/props';

const DEFAULT_WIDTH = '100%';
const DEFAULT_MARGIN = 0;

const TebInput = forwardRef<HTMLInputElement, TebInputProps>(
  (
    {
      id,
      name,
      value,
      type = InputType.text,
      tabIndex,
      mandatory = false,
      onInputChange,
      onInputBlur,
      onIconClick,
      onKeydown,
      suffix,
      placeholder,
      assistiveText,
      error = false,
      readonly = false,
      disabled,
      width = DEFAULT_WIDTH,
      margin = DEFAULT_MARGIN,
      size = InputSize.medium,
      icon = '',
      editable,
      maxlength,
      validation,
      country = 'TR',
    },
    ref,
  ) => {
    const [inputValue, setInputValue] = useState(value);
    const [focused, setFocused] = useState(false);
    const [hasError, setHasError] = useState<boolean>(error);

    const inputRef = useRef<HTMLInputElement | null>(null);

    useEffect(() => {
      let valid = false;
      if (validation) {
        valid = new RegExp(validation).test(String(value));
        setHasError(!valid);
      }

      let newValue = String(value);

      if (type === 'tel') {
        const { formattedValue, formatLength } = 
mask.phone
(newValue, country);
        setHasError(formatLength);
        newValue = formattedValue;
      }
      setInputValue(newValue);
    }, [value, country]);

    useEffect(() => {
      setHasError(error);
    }, [error]);

    const updatePhoneInputCursor = useCallback(() => {
      if (inputRef.current && type === 'tel') {
        const { position } = 
mask.phone
(String(value), country);
        inputRef.current.setSelectionRange(position, position);
      }
    }, [value, country, type]);

    useEffect(() => {
      updatePhoneInputCursor();
    }, [updatePhoneInputCursor]);
    useImperativeHandle(ref, () => inputRef.current as HTMLInputElement);

    const placeholderText = (): string => {
      return `${placeholder}${mandatory ? '*' : ''}`;
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
      const { shiftKey, key } = e;
      onKeydown?.({ shiftKey, key });
    };

    const handleInputChange = (
      e: React.ChangeEvent<HTMLInputElement>,
    ): void => {
      let newValue = e.target.value;

      if (type === 'tel') {
        const { formattedValue: value } = 
mask.phone
(newValue, country);
        newValue = value;
      }

      setInputValue(newValue);
      onInputChange?.({ ...e, target: { ...e.target, value: newValue, id } });
    };

    const handleInputBlur = (e: React.ChangeEvent<HTMLInputElement>): void => {
      onInputBlur?.(e);
      setFocused(false);
    };

    const handleInputClick = (): void => {
      setFocused(true);
      inputRef && inputRef?.current?.focus();
    };

    const handleIconClick = (e: React.MouseEvent<HTMLButtonElement>): void => {
      e.preventDefault();
      onIconClick?.(e);
    };

    const handleInputFocus = (): void => {
      setFocused(true);
    };

    const handleClick = disabled ? undefined : handleIconClick;

    const input = classNames({
      [styles.hasValue]: !!inputValue,
      [styles.hasError]: hasError,
      [styles.editable]: editable,
    });

    const container = classNames(styles.container, {
      [styles.hasFocus]: focused,
      [styles.hasError]: hasError,
      [styles.disabled]: disabled,
      [styles[`${size}`]]: size,
      [styles[`${type}`]]: type,
    });

    const wrapper = classNames(styles.wrapper, {
      [styles.disabled]: disabled,
    });

    const iconSize: Record<string, number> = {
      [InputSize.small]: 16,
      [InputSize.medium]: 16,
      [InputSize.large]: 20,
    };

    const iconStyle = iconSize[size as InputSize];
    const customIconStyle = {
      ...(size === InputSize.large && { padding: '2px' }),
      color: disabled ? '#C0BFBE' : '#ABA9A8',
    };

    const containerStyle = {
      ...(type === 'tel' && {
        '--teb-placeholder-x-axis': '-32px',
      }),
    } as React.CSSProperties;

    const wrapperStyle = {
      '--teb-input-default-width': `${width}${typeof width === 'number' ? 'px' : ''}`,
      '--teb-input-margin': `${margin}${typeof margin === 'number' ? 'px' : ''}`,
    } as React.CSSProperties;

    const placeholderContent = placeholder && (
      <div className={styles.placeholder}>{placeholderText()}</div>
    );

    const warningIconProps = {
      name: 'circle-warning',
      width: 14,
      height: 14,
      style: { padding: 1, marginRight: 4 },
    } as const;

    const assistiveTextContent = assistiveText && (
      <div className={styles.assistiveText}>
        <Icon {...warningIconProps} />
        {assistiveText}
      </div>
    );

    const endAdornment = icon ? (
      <span
        id="input-adornment"
        onMouseDown={handleClick}
        style={{ zIndex: 1 }}>
        <Icon
          name={icon}
          width={iconStyle}
          height={iconStyle}
          style={customIconStyle}
          disabled={disabled}
        />
      </span>
    ) : (
      suffix
    );

    const countryFlagIcon = type === 
InputType.tel
 && (
      <img
        src={`https://flagcdn.com/${country?.toLowerCase()}.svg`}
        width="24"
        alt={country}
        style={{ display: 'flex', marginRight: 8 }}
      />
    );

    const inputProps = {
      id,
      name,
      className: input,
      value: inputValue,
      tabIndex,
      type,
      readOnly: readonly,
      disabled,
      onFocus: handleInputFocus,
      onChange: handleInputChange,
      onBlur: handleInputBlur,
      onKeyDown: handleKeyDown,
      ref: inputRef,
      maxLength: maxlength,
    };

    return (
      <div
        id={`teb-input-wrapper-${id}`}
        className={wrapper}
        style={wrapperStyle}>
        <div
          className={container}
          onClick={handleInputClick}
          style={containerStyle}>
          {countryFlagIcon}
          <div className={styles.inputWrapper} id={id}>
            <input {...inputProps} />
            {placeholderContent}
            {endAdornment}
          </div>
        </div>
        {assistiveTextContent}
      </div>
    );
  },
);
export default TebInput; 

