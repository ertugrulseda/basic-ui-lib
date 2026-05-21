import { type CSSProperties } from 'react';
import { InputSize } from './types';

export const customStyles = (
  margin: number,
  maxWidth: number,
): CSSProperties => {
  return {
    margin,
    maxWidth: `${maxWidth}px`,
  };
};

export const datepickerCustomStyle = (style?: any): any => {
  const { padded, width, margin } = style;

  return {
    palette: {
      primary: {
        main: '#00915A',
      },
    },
    zIndex: {
      modal: 10002,
    },
    components: {
      MuiPopover: {
        styleOverrides: {
          root: {
            zIndex: 150,
          },
        },
      },
      MuiModal: {
        styleOverrides: {
          root: {
            zIndex: 150,
          },
        },
      },
      MuiOutlinedInput: {
        styleOverrides: {
          root: {
            borderRadius: '6px',
            fontFamily: 'Rubik, sans-serif',
            '&:hover .MuiOutlinedInput-notchedOutline': {
              borderColor: '#00915A',
            },
          },
        },
      },
      MuiFormControl: {
        styleOverrides: {
          root: {
            height: '40px',
            width: typeof width === 'number' ? `${width}px` : width,
            margin: typeof margin === 'number' ? `${margin}px` : margin,
            fontFamily: 'Rubik, sans-serif',
          },
        },
      },
      MuiTypography: {
        styleOverrides: {
          root: {
            fontFamily: 'Rubik, sans-serif',
          },
        },
      },
      MuiDateCalendar: {
        styleOverrides: {
          root: {
            maxWidth: ' 320px',
          },
        },
      },
      MuiInputLabel: {
        styleOverrides: {
          root: {
            top: padded ? 0 : '-1px',
            fontFamily: 'Rubik, sans-serif',
          },
        },
      },
      MuiPickersFadeTransitionGroup: {
        styleOverrides: {
          root: {
            fontFamily: 'Rubik, sans-serif',
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            borderRadius: '6px',
            boxShadow: '0px 0px 8px 0px #DADADA',
          },
        },
      },
      MuiPickersDay: {
        styleOverrides: {
          root: {
            fontFamily: 'Rubik, sans-serif',
          },
        },
      },
    },
  };
};

interface IconStyle {
  size: number;
  padding: string;
  margin?: string;
}

interface SizeStyles {
  [InputSize.small]: IconStyle;
  [InputSize.medium]: IconStyle;
  [InputSize.large]: IconStyle;
}

const createIconStyles = (
  sizes: Record<InputSize, { size: number; padding: string; margin?: string }>,
): SizeStyles => ({
  [InputSize.small]: sizes.small,
  [InputSize.medium]: sizes.medium,
  [InputSize.large]: sizes.large,
});

const createPopupStyles = (length: number): CSSProperties => {
  return {
    margin: 0,
    padding: 0,
    position: 'absolute',
    width: '100%',
    borderRadius: '6px',
    boxShadow: '0px 4px 8px 0px #dadada',
    overflowY: length > 4 ? 'scroll' : 'hidden',
  } as CSSProperties;
};

export const textInputStyles = (length: number) => ({
  toggleIcon: createIconStyles({
    small: { size: 14, padding: '1px' },
    medium: { size: 14, padding: '1px' },
    large: { size: 20, padding: '2px' },
  }),
  clearIcon: createIconStyles({
    small: { size: 12, padding: '2px', margin: '0 4px' },
    medium: { size: 12, padding: '2px', margin: '0 4px' },
    large: { size: 16, padding: '4px', margin: '0 4px' },
  }),
  helperIcon: createIconStyles({
    small: { size: 14, padding: '1px', margin: '0 4px 0 0' },
    medium: { size: 14, padding: '1px', margin: '0 4px 0 0' },
    large: { size: 14, padding: '1px', margin: '0 4px 0 0' },
  }),
  popup: createPopupStyles(length),
}); 