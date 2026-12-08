import React, { FC, useEffect, useState } from 'react';
import {
  CurrencySuffixProps,
  CurrencyType,
  NumericType,
} from '../../../../utils';
import styles from './CurrencySuffix.module.scss';
import { Icon } from 'tebicons';
import classNames from 'classnames';
import CurrencyPopover from './CurrencyPopover';

export const CurrencySuffix: FC<CurrencySuffixProps> = ({
  id,
  size,
  type,
  fixedCurrency,
  defaultCurrency = CurrencyType.TL,
  disabled = false,
}) => {
  const determineCurrency = (
    type: NumericType,
    defaultCurrency: string | undefined,
  ): string | undefined => {
    const currencyMap: { [key in NumericType]?: string | undefined } = {
      PC_ORAN: '%',
      PC_FAIZ_ORAN: '%',
      OTHER: '',
    };

    return currencyMap[type] ?? defaultCurrency;
  };

  const [open, setOpen] = useState<boolean>(false);
  const [currency, setCurrency] = useState<string | undefined>(() =>
    determineCurrency(type, defaultCurrency),
  );

  useEffect(() => {
    setCurrency(determineCurrency(type, defaultCurrency));
  }, [type, defaultCurrency]);

  const suffixClassNames = classNames(styles.currencySuffix, {
    [styles[`${size}`]]: size,
    [styles.disabled]: disabled,
  });

  const listItemStyles = classNames(styles.item, {
    [styles[`${size}`]]: size,
  });

  const popoverStyles = {
    position: 'absolute',
    marginTop: '4px',
  } as React.CSSProperties;

  const toggleList = () => setOpen(!open);
  const handleClick = () => toggleList();
  const handleListItemClick = (value: string) => {
    if (!fixedCurrency) {
      toggleList();
      setCurrency(value);
    }
  };

  const isSelectable =
    !(type === 'PC_ORAN' || type === 'PC_FAIZ_ORAN') && type !== 'OTHER';

  const suffix = (
    <div
      id={id}
      className={suffixClassNames}
      onClick={handleClick}
      style={
        {
          '--teb-numeric-currency-suffix-pointer-events': fixedCurrency
            ? 'none'
            : 'unset',
        } as React.CSSProperties
      }>
      <span className={styles.currencyFigure}>{currency}</span>
      {!fixedCurrency && isSelectable && (
        <Icon name="down" width={16} height={16} />
      )}
    </div>
  );

  if (!fixedCurrency && isSelectable) {
    return (
      <>
        {suffix}
        {open && (
          <CurrencyPopover
            id={`teb-numeric-currency-popover-${id}`}
            style={popoverStyles}>
            <ul className={styles.list}>
              {Object.values(CurrencyType).map((el: string, index: number) => (
                <li
                  className={listItemStyles}
                  key={`${el} - ${index}`}
                  onClick={() => handleListItemClick(el)}>
                  {el}
                </li>
              ))}
            </ul>
          </CurrencyPopover>
        )}
      </>
    );
  }
  return suffix;
}; 

