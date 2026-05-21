import { locale } from './countries';
import { PhoneMaskOutput } from './types';

const NUMERIC_PATTERN = /[^0-9]/g;
const FORMAT_HASH_PATTERN = /[^#]/g;

export const mask = {
  phone: (value: string, country: keyof typeof locale): PhoneMaskOutput => {
    let formatLength = !locale[country] || !value;

    const { code, format } = locale[country];
    const numericValue = value.replace(NUMERIC_PATTERN, '');

    let index = code.length - 1;
    let formattedValue = '';

    const numericLength = code.replace(NUMERIC_PATTERN, '').length;
    const formatHashLength = format.replace(FORMAT_HASH_PATTERN, '').length;

    formatLength =
      numericValue.slice(numericLength).length !== formatHashLength;

    const startIndex = code.length + 1;

    let numericPosition = startIndex;

    for (const char of format) {
      if (char === '#') {
        formattedValue += numericValue[index] ?? '_';
        if (index < numericValue.length) {
          numericPosition = formattedValue.length + startIndex;
          index++;
        }
      } else {
        formattedValue += char;
      }
    }

    return {
      formattedValue: (code + ' ' + formattedValue).trimEnd(),
      formatLength,
      position: numericPosition,
      code,
    };
  },
  text: (value: string): string => {
    return value.replace(/[^a-zA-Z0-9]/g, '');
  },
  number: (value: string): string => {
    return value.replace(/[^0-9]/g, '');
  },
}; 