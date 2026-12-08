import { locale } from './countries';
import { CountryDetails, NumericType } from './types';
import * as locales from 'date-fns/locale';
import { Locale } from 'date-fns';

export { Locale, locales };

export const formatLocale = (value: string, code: string): string => {
  if (code === 'TR') {
    return value !== ''
      ? value
          .replace(/\D/g, '')
          .replace(
            /(\d{1,3})(\d{1,3})?(\d{1,2})?(\d{1,2})?/g,
            (str: string, f: string, s: string, t: string, w: string) => {
              let strg = '';
              if (w) {
                strg += `${f} ${s} ${t} ${w}`;
              } else if (t) {
                strg += `${f} ${s} ${t}`;
              } else if (s) {
                strg += `${f} ${s}`;
              } else if (f) {
                strg += `${f}`;
              }
              return strg;
            },
          )
      : value;
  }
  return value.replace(/\D/g, '');
};

export const getMaxInputLength = (countryCode: string): number => {
  const country = (locale as CountryDetails)[countryCode];
  return (country.format?.match(/X/g) || [])?.length ?? 0;
};

export const escapeRegexStr = (regex: string): string =>
  regex.replace(/\\/g, '\\\\');

export const formatPhoneString = (
  countryCode: string,
  value: string,
): { value: string; error: boolean; message: string; maxlength: number } => {
  const country = (locale as CountryDetails)[countryCode];
  let message = '';
  let error = false;
  if (!country) {
    message = 'Ülke giriniz';
    error = true;
  }
  const { format } = country || {};
  const formatLength = (format?.match(/X/g) || [])?.length ?? 0;

  if (value.length !== formatLength && formatLength > 0) {
    message = `${formatLength} karakter uzunluğunda olmalıdır!`;
    error = true;
  } else if (value.length === formatLength) {
    error = false;
  }

  let numberIndex = 0;
  let formattedNumber = '';

  for (let i = 0; i < format?.length; i++) {
    if (format[i] === 'X') {
      if (value && numberIndex < value?.length) {
        formattedNumber += value[numberIndex];
        numberIndex++;
      }
    } else if (numberIndex < value?.length) {
      formattedNumber += format[i];
    }
  }
  return { value: formattedNumber, error, message, maxlength: formatLength };
};

export const capitalize = (value: string): string =>
  value.charAt(0).toUpperCase() + value.slice(1);

export const isNumeric = (value: string): RegExpMatchArray | null =>
  value.match('^[0-9]+$');

export const parseNonStandardDate = (str: string): Date | null => {
  const year = parseInt(str.slice(0, 4), 10);
  const month = parseInt(str.slice(4, 6), 10) - 1;
  const day = parseInt(str.slice(6, 8), 10);
  let date;

  if (month > 12 || day > 31) return null;
  else {
    date = new Date(year, month, day);

    if (isNaN(date.getTime())) {
      date.setHours(0);
      date.setMinutes(0);
      date.setSeconds(0);
      date.setMilliseconds(0);
    }
  }

  return date;
};

export const formatTime = (date: Date): string =>
  `${date.getHours()}`.slice(-2) + ':' + `${date.getMinutes()}`.slice(-2);

export const getNonStandardDateString = (
  date: Date | null | undefined,
): string => {
  const day = date?.getDay();
  const year = date?.getFullYear();
  const month = date?.getMonth() ?? 1;
  return year + `${month + 1}`.slice(-2) + `${day}`.slice(-2);
};

export const addLeadingZero = (value: number): string => `0${value}`.slice(-2);

// eg 29/08/2004 gets converted to 20040829
export const monthToComparableNumber = (date: string): number | null => {
  if (date === undefined || date === null || date.length !== 10) {
    return null;
  }
  const yearNumber = Number.parseInt(date.substring(6, 10));
  const monthNumber = Number.parseInt(date.substring(3, 5));
  const dayNumber = Number.parseInt(date.substring(0, 2));
  return yearNumber * 10000 + monthNumber * 100 + dayNumber;
};

export const dateComparator = (date1: string, date2: string): number => {
  const date1Number = monthToComparableNumber(date1);
  const date2Number = monthToComparableNumber(date2);
  if (date1Number === null && date2Number === null) {
    return 0;
  }
  if (date1Number === null) {
    return -1;
  }
  if (date2Number === null) {
    return 1;
  }
  return date1Number - date2Number;
};

// Sayıyı formatlayan fonksiyon
export const formatEditableNumber = (input: any): string => {
  const inputValue = input.value;
  const precision = input.precision;
  const numerictype = input.numerictype;
  const hasdot = input.hasdot;
  if (!inputValue) return '';
  if (inputValue === '-') return '-';

  let numericValue = inputValue.replace(/[^0-9,-]/g, ''); // Sadece sayı, virgül ve eksi işareti kabul et

  if (precision === 0) {
    // If precision is zero, remove all formatting
    numericValue = numericValue.split(',')[0];
    if (hasdot) {
      return addThousandSeperator(numericValue);
    } else {
      return numericValue; // Return plain result
    }
  }

  // Eğer virgülden sonra basamak varsa
  if (numericValue.includes(',')) {
    const [integerPart, decimalPart] = numericValue.split(',');
    // Virgülden sonra precision kadar basamağa izin ver
    const trimmedDecimalPart = decimalPart.slice(0, precision);

    numericValue = integerPart + ',' + trimmedDecimalPart;
  } else {
    // Sadece tam sayı varsa, onu 29 basamakla sınırla
    numericValue = numericValue.slice(0, 29);
  }
  // Binlik ayırıcı nokta ekle

  let result = '';

  if (numerictype === NumericType.OTHER) {
    if (hasdot) {
      result = addThousandSeperator(numericValue);
    } else {
      result = numericValue;
    }
  } else {
    result = addThousandSeperator(numericValue);
  }
  return result;
};

const addThousandSeperator = (numericVal: string) => {
  const parts = numericVal.split(',');
  let integerPartWithDots;
  let result = '';

  if (parts.length > 0) {
    if (parts[0] !== '-') {
      integerPartWithDots = new Intl.NumberFormat('tr-TR').format(
        parseInt(parts[0], 10),
      );
      result =
        parts.length > 1
          ? integerPartWithDots + ',' + parts[1]
          : integerPartWithDots;
    }
  }
  return result;
};

// örnek  '1234.982' --> 1.234,98
export const formatStringToNumber = (input: any) => {
  let inputVal = input.value;

  if (!inputVal) return '';
  // Öncelikle input'un geçerli bir sayı olup olmadığını kontrol ediyoruz (negatif sayı desteği ile)
  if (!/^-?\d{1,29}(\.\d{1,2})?$/.test(inputVal)) {
    throw new Error(
      'Geçersiz format. Lütfen 12345.67 veya -12345.67 gibi bir sayı giriniz.',
    );
  }
  // Sayının negatif olup olmadığını kontrol ediyoruz
  const isNegative = inputVal.startsWith('-');
  if (isNegative) {
    inputVal = inputVal.slice(1); // Negatif işaretini geçici olarak çıkarıyoruz
  }
  // Sayıyı tam ve ondalık kısımlarına ayırıyoruz
  const parts = inputVal.split('.');
  const integerPart = parts[0];
  // Tam sayı kısmı
  let decimalPart = parts[1] || '';
  // Ondalık kısmı varsa  Ondalık kısmı 2 basamağa tamamlıyoruz
  decimalPart = decimalPart.padEnd(2, '0').slice(0, 2);
  // Tam sayı kısmını 3'erli gruplar halinde ayırıp noktalar ekliyoruz
  // let formattedInt = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  let formattedInt = new Intl.NumberFormat('tr-TR').format(
    parseInt(integerPart, 10),
  );
  // Eğer sayı negatifse işareti tekrar ekliyoruz
  if (isNegative) {
    formattedInt = '-' + formattedInt;
  }
  // Formatlanmış tam sayı ve ondalık kısmı birleştirip sonucu döndürüyoruz
  return `${formattedInt},${decimalPart}`;
};

export const areDatesEqual = (
  date1: Date | null | string,
  date2: Date | null | string,
): boolean => {
  try {
    const firstDate = date1 instanceof Date ? date1 : new Date(date1!);
    const secondDate = date2 instanceof Date ? date2 : new Date(date2!);

    if (isNaN(firstDate.getTime()) || isNaN(secondDate.getTime())) {
      throw new Error('Invalid date parameter provided');
    }

    return (
      firstDate.getFullYear() === secondDate.getFullYear() &&
      firstDate.getMonth() === secondDate.getMonth() &&
      firstDate.getDate() === secondDate.getDate()
    );
  } catch (error:any) {
    throw new Error('Error comparing dates: ' + error.message);
  }
}; 