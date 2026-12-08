import React, {
  ChangeEvent,
  useEffect,
  useRef,
  useState,
  forwardRef,
  useImperativeHandle,
} from 'react';
import styles from './tebnumeric.module.scss';
import classNames from 'classnames';
import {
  InputSize,
  NumericType,
  NumericVariant,
  EXCEPTKEYSFORTEBNUMERIC,
} from '../../utils/types';

import { formatEditableNumber } from '../../utils/format';
import { TebNumericHandles, TebNumericProps } from '../../utils/props';
import { CurrencySuffix } from './components';
const DEFAULT_WIDTH = '100%';
const DEFAULT_MARGIN = 0;
const MAX_LENGTH_MESSAGE = 'Maksimum Uzunluk Aşıldı';

const TebNumeric = forwardRef<TebNumericHandles, TebNumericProps>(
  (
    {
      id,
      tabIndex,
      header = '',
      numericType = NumericType.PC_TUTAR,
      precision = 0,
      onLeave,
      value: propValue = undefined,
      maxLength = 29,
      width = DEFAULT_WIDTH,
      margin = DEFAULT_MARGIN,
      error = false,
      helperText = '',
      size = InputSize.medium,
      disabled = false,
      style,
      isBackGroundTransparent = false,
      hasDot = true,
      variant = NumericVariant.default,
      onKeyDown,
      fixedCurrency,
      defaultCurrency,
    },
    ref,
  ) => {
    const [value, setValue] = useState<string>('');
    const [isFocused, setIsFocused] = useState(false);
    const [precisionVal, setPrecisionVal] = useState<number>(precision);
    const [isMaxLengthError, setIsMaxLengthError] = useState(false);
    const [isError, setIsError] = useState(error);
    const inputRef = useRef<HTMLInputElement>(null);
    const cursorPosRef = useRef<number | null>(null);

    const helperTextValue = isMaxLengthError ? MAX_LENGTH_MESSAGE : helperText;

    const handleFocus = () => setIsFocused(true);
    console.log(numericType);

    // String değeri number'a dönüştüren fonksiyon
    const parseNumber = (formattedValue: string): number => {
      const normalizedValue = formattedValue
        .replace(/\./g, '')
        .replace(',', '.'); // Noktaları kaldır ve virgülü noktaya çevir
      return parseFloat(normalizedValue);
    };

    useImperativeHandle(ref, () => ({
      clear: (): void => {
        setValue('');
      },
    }));

    // Component mount olduğunda veya prop'dan gelen value değiştiğinde tetiklenir
    useEffect(() => {
      let val1;

      if (propValue === undefined || propValue === null || isNaN(propValue as number)) {
        setValue('');
      } else if (propValue === 0) {
        setValue('0');
      } else {
        if (typeof propValue === 'string') {
          //imkansız gibi görünse de, gridten string geliyor bu değer.
          val1 = Number(propValue);
        } else {
          val1 = propValue;
        }
        if (numericType === NumericType.OTHER) {
          const val = val1.toFixed(precision).replace('.', ',');
          setValue(
            formatEditableNumber({
              value: val,
              precision: precision,
              numerictype: numericType,
              hasdot: hasDot,
            }),
          ); // prop'dan gelen değeri formatla
        } else {
          let pre = 0;
          if (numericType === NumericType.PC_ORAN) {
            pre = 4;
          } else if (numericType === NumericType.PC_FAIZ_ORAN) {
            pre = 8;
          } else if (
            numericType === NumericType.PC_KUR ||
            numericType === NumericType.PC_PARITE
          ) {
            pre = 5; //belli değil
          } else if (
            numericType === NumericType.PC_TUTAR_BUYUK ||
            numericType === NumericType.PC_TUTAR
          ) {
            pre = 2; //belli değil
          } else {
            pre = 0;
          }
          setPrecisionVal(pre);
          const val = val1.toFixed(pre).replace('.', ',');
          setValue(
            formatEditableNumber({
              value: val,
              precision: pre,
              numerictype: numericType,
              hasdot: true,
            }),
          ); // prop'dan gelen değeri formatla
        }
      }
    }, [propValue, precision, numericType, hasDot]);

    useEffect(() => {
      setIsError(error);
    }, [error]);

    useEffect(() => {
      if (cursorPosRef.current !== null && inputRef.current) {
        inputRef.current.setSelectionRange(cursorPosRef.current, cursorPosRef.current);
        cursorPosRef.current = null;
      }
    }, [value]);

    // Girdi değiştiğinde çağrılan fonksiyon
    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
      const inputValue = e.target.value;
      const cursor = e.target.selectionStart ?? 0;
      const integerPart = inputValue.split(',')[0];
      const integerPartwithoutdot = integerPart.replace(/\./g, '');
      if (integerPartwithoutdot.length <= maxLength) {
        setIsMaxLengthError(false);
        setIsError(false);
        const newValue = formatEditableNumber({
          value: inputValue,
          precision: precisionVal,
          numerictype: numericType,
          hasdot: hasDot,
        });
        cursorPosRef.current = cursor + (newValue.length - inputValue.length);
        setValue(newValue);
      } else {
        setIsMaxLengthError(true);
        setIsError(true);
      }
    };
    // İmleç componentten ayrıldığında (onBlur olayı)
    const handleBlur = () => {
      console.log('handleBlur');
      setIsFocused(false);
      if (onLeave) {
        const integerPart = value.split(',')[0];
        const integerPartwithoutdot = integerPart.replace(/\./g, '');
        if (integerPartwithoutdot.length <= maxLength) {
          setIsMaxLengthError(false);
          setIsError(false);
          const numericValue = parseNumber(value);
          onLeave(isNaN(numericValue) ? undefined : numericValue);
        } else {
          setIsMaxLengthError(true);
          setIsError(true);
        }
      }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
      console.log('handleKeyDown');
      const { key } = e;
      console.log(e);
      const isexceptkeypressed = Object.values(
        EXCEPTKEYSFORTEBNUMERIC,
      ).includes(key as any);
      if (!isexceptkeypressed) {
        e.stopPropagation();
        e.preventDefault();
        onKeyDown?.(e);
      }
    };

    const containerStyle = {
      '--teb-numeric-default-width': `${width}${typeof width === 'number' ? 'px' : ''}`,
      '--teb-numeric-margin': `${margin}${typeof margin === 'number' ? 'px' : ''}`,
    } as React.CSSProperties;

    const renderCurrencySuffix = () => (
      <CurrencySuffix
        size={size}
        type={numericType}
        fixedCurrency={fixedCurrency}
        defaultCurrency={defaultCurrency}
        disabled={disabled}
      />
    );

    return (
      <div
        className={styles.numericcontainer}
        id={id}
        tabIndex={tabIndex}
        style={{ ...style, ...containerStyle }}>
        <label
          htmlFor="numberInput"
          className={classNames(styles.numericheader, {
            [styles.numericerror]: isError,
            [styles.numericfocused]: isFocused,
            [styles.numericbackgroundtransparent]:
              isBackGroundTransparent === true,
            [styles.numericdisabled]: disabled,
          })}>
          {!isBackGroundTransparent && header}
        </label>
        <div
          className={classNames(styles.numericwrapper, {
            [styles.numericerror]: isError,
          })}>
          <input
            ref={inputRef}
            id="numberInput"
            type="text"
            value={value}
            onFocus={handleFocus}
            onChange={handleChange}
            onBlur={handleBlur}
            onKeyDown={handleKeyDown}
            className={classNames(styles.numericfield, {
              [styles.numericerror]: isError,
              [styles.numericsmall]: size === InputSize.small,
              [styles.numericmedium]: size === InputSize.medium,
              [styles.numericlarge]: size === InputSize.large,
              [styles.numericbackgroundtransparent]:
                isBackGroundTransparent === true,
              [styles.numericdisabled]: disabled,
              [styles.numerivariantstandart]: variant === NumericVariant.standart,
            })}
            disabled={disabled}
          />
          {numericType !== NumericType.OTHER && (
            <div
              className={classNames(styles.numericsuffix, {
                [styles.numericerror]: isError,
              })}>
              {renderCurrencySuffix()}
            </div>
          )}
        </div>
        {helperTextValue && (
          <span
            className={classNames(styles.numerichelpertext, {
              [styles.numericerror]: isError,
              [styles.numericdisabled]: disabled,
            })}>
            {helperTextValue}
          </span>
        )}
      </div>
    );
  },
);
export default TebNumeric; 