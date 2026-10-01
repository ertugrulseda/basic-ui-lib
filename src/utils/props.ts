import type { CSSProperties, ReactNode } from 'react';
import type { AgGridReactProps } from 'ag-grid-react';
import { CardVariant,CheckState, HeaderVariant , TebComboBoxOption ,
  ChipVariant, InputType, keytype, ButtonType, ButtonVariant, InputSize,
   AutoCompleteVariant,NumericType,CurrencyType,NumericVariant} from './types';
import { type SvgIconProps } from '@mui/material/SvgIcon'; 
import type { IconButtonProps } from '@mui/material';

export interface TebDataGridEnterpriseProps extends AgGridReactProps {
  style?: CSSProperties;
  [key: string]: any;
}

import type {
  AutocompleteChangeDetails,
  AutocompleteChangeReason,
  AutocompleteInputChangeReason,
} from '@mui/base/useAutocomplete/useAutocomplete'; 
export interface TebAutoCompleteProps<T> {
  id?: string;
  name?: string;
  label?: string;
  tabIndex?: number;
  options: T[];
  value?: T | null;
  disabled: boolean;
  inputValue?: string;
  helperText?: string;
  helperIcon?: string;
  placeholder?: string;
  error: boolean;
  width?: string | number;
  zIndex?: number;
  size: InputSize;
  margin?: string | number;
  noOptionsText: React.ReactNode;
  variant?: AutoCompleteVariant;
  getOptionLabel?: (option: T) => string;
  isOptionEqualToValue?: (option: T, value: T) => boolean;
  onChange?: (
    event: React.SyntheticEvent,
    value: T | null,
    reason: AutocompleteChangeReason,
    details?: AutocompleteChangeDetails<T>,
  ) => void;
  onInputChange?: (
    event: React.SyntheticEvent,
    value: string,
    reason: AutocompleteInputChangeReason,
  ) => void;
} 



export interface TebButtonProps {
  size: InputSize;
  variant: ButtonVariant;
  disabled?: boolean;
  type: ButtonType;
  destructive?: boolean;
  id?: string;
  form?: string;
  tabIndex?: number;
  style?: React.CSSProperties;
  children?: string | JSX.Element | JSX.Element[];
  shouldPropagate?: boolean;
  shouldPrevent?: boolean;
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  iconName?: string;
  loading?: boolean;
} 

export interface TreeNode {
  id: string;
  name: string | ReactNode;
  parentId?: string;
  children?: TreeNode[];
}

export interface TreeItemClickPayload {
  id: string;
  name: string | ReactNode;
  selected: boolean | null;
}

interface TebTreeViewBaseProps {
  /** Tree data – supports unlimited nesting */
  data: TreeNode[];
  /** Tab index forwarded to each focusable row */
  tabIndex?: number;
  /** When true, checkboxes (20×20 px) are shown before each label */
  hasCheckbox?: boolean;
  /** Called when loadChildrenDynamically is true and a node is clicked; must return the children to inject */
  onLoadChildren?: (node: TreeNode) => TreeNode[];
  /** Fired whenever any row is clicked; returns id, name and selected state */
  onTreeItemClicked?: (payload: TreeItemClickPayload) => void;
  /** Fired ONLY when a checkbox is toggled; receives all currently-selected nodes */
  onTreeItemSelected?: (selectedItems: TreeNode[]) => void;
  /** When true, shows box shadow and rounded border around the tree. Default: true */
  hasBorder?: boolean;
}

export type TebTreeViewProps = TebTreeViewBaseProps & (
  | {
      /** Dynamic child loading is active – activeItemId is not supported in this mode */
      loadChildrenDynamically: true;
      activeItemId?: never;
    }
  | {
      loadChildrenDynamically?: false;
      /**
       * The id of the TreeNode that should be visually selected.
       * All ancestor nodes are automatically expanded so the item is visible.
       * Not available when loadChildrenDynamically is true.
       */
      activeItemId?: string;
    }
);


export interface TreeNodeRowProps {
  node: TreeNode;
  depth: number;
  tabIndex: number;
  hasCheckbox: boolean;
  checked: Set<string>;
  expanded: Set<string>;
  activeItemId?: string;
  onToggleExpand: (id: string) => void;
  onToggleCheck: (node: TreeNode) => void;
  onRowClick: (node: TreeNode, payload: TreeItemClickPayload) => void;
}


export interface CheckboxProps {
  state: CheckState;
  onClick: (e: React.MouseEvent) => void;
}

export interface TebRichHeaderProps {
  primaryTitle: React.ReactNode | string;
  secondaryTitle?: React.ReactNode | string;
  centerSlot?: React.ReactNode | string;
  infoLabel: React.ReactNode | string;
  variant: HeaderVariant;
  primaryIcon: string;
  secondaryIcon: string;
  onPrimaryAction: (event: React.MouseEvent<HTMLOrSVGElement>) => void;
  onSecondaryAction: (event: React.MouseEvent<HTMLOrSVGElement>) => void;
} 

export interface IconProps extends SvgIconProps {
  filledColor?: string;
} 

export interface TebCheckBoxProps {
  id?: string;
  name?: string;
  tabIndex?: number;
  disabled?: boolean;
  checked?: boolean;
  indeterminate?: boolean;
  error?: boolean;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  label?: string;
  margin?: string | number;
} 

export interface TebComboBoxProps {
  id: string;
  name?: string;
  value?: TebComboBoxOption;
  tabIndex: number;
  suffix?: React.ReactElement;
  placeholder?: string;
  assistiveText?: string;
  error?: boolean;
  disabled?: boolean;
  width?: string | number;
  icon?: string;
  open: boolean;
  size: InputSize;
  useChips?: boolean;
  options: TebComboBoxOption[];
  multiple?: boolean;
  margin?: string | number;
  onClear?: () => void;
  onOpen?: (visible: boolean) => void;
  onClose?: (visible: boolean) => void;
  onInputBlur?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onInputChange?: (value: TebComboBoxOption | TebComboBoxOption[]) => void;
} 

export interface TebChipProps {
  label: string;
  variant?: ChipVariant;
  onDelete?: () => void;
  onClick?: () => void;
  size?: 'small' | 'medium';
  id?: string;
  tabIndex?: number;
  editable?: boolean;
  labelValidationRule?: RegExp;
} 

export interface TebIconButtonProps extends Omit<IconButtonProps, 'color'> {
  id?: string;
  tabIndex?: number;
  icon: React.ReactElement<React.JSX.IntrinsicElements, 'svg'>;
  onClick: (event: React.MouseEvent<HTMLButtonElement>) => void;
  disabled?: boolean;
  shouldPropagate?: boolean;
  shouldPrevent?: boolean;
  style?: React.CSSProperties;
} 


export interface TebInputProps {
  id: string;
  name?: string;
  value: string | number;
  type: InputType;
  tabIndex: number;
  mandatory?: boolean;
  onInputChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onInputBlur?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onIconClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  onKeydown?: (value: keytype) => void;
  suffix?: React.ReactElement;
  placeholder?: string;
  assistiveText?: string;
  error?: boolean;
  readonly?: boolean;
  disabled?: boolean;
  width?: string | number;
  margin?: string | number;
  size: InputSize;
  icon?: string;
  editable?: boolean;
  maxlength?: number;
  validation?: RegExp;
  country?: 'TR' | 'US';
} 

export interface TebCardProps {
  title?: string;
  width?: string | number;
  height?: string | number;
  variant?: CardVariant;
  actions?: React.ReactNode;
  children?: React.ReactNode;
  hasDefaultOverflow?: boolean;
  disableVerticalScroll?: boolean;
  disableHorizontalScroll?: boolean;
} 

// Responsive value type for t-shirt sizes and gaps
export type ResponsiveValue<T> = {
  xs?: T;
  sm?: T;
  md?: T;
  lg?: T;
  xl?: T;
  xxl?: T;
}; 

export interface TebLayoutGridProps {
  size?: number;
  columns?: number;
  //xs?: number;
  sm?: number;
  md?: number;
  lg?: number;
  //xl?: number;
  //xxl?: number;
  container?: boolean;
  child?: boolean;
  children: React.ReactNode;
  spacing?: string | ResponsiveValue<string>;
  rowSpacing?: string | ResponsiveValue<string>;
  columnSpacing?: string | ResponsiveValue<string>;
  alignment?: 'start' | 'center' | 'end' | 'stretch';
  justifyContent?:
    | 'start'
    | 'center'
    | 'end'
    | 'space-between'
    | 'space-around';
  span?: number | ResponsiveValue<number>;
  order?: number;
  wrap?: 'wrap' | 'wrap-reverse';
  className?: string;
  style?: React.CSSProperties;
}

// MUI DatePickerProps ile aynı prop isimleri, MUI bağımlılığı yok
export interface TebDatePickerProps {
  // ── Değer & Etiket ──────────────────────────────────────────
  value: Date | null;
  label: string;
  // ── Kontrollü açık/kapalı durum ─────────────────────────────
  open?: boolean;
  // ── Kısıtlamalar ────────────────────────────────────────────
  disablePast?: boolean;
  disableFuture?: boolean;
  disableHighlightToday?: boolean;
  minDate?: Date;
  maxDate?: Date;
  shouldDisableDate?: (day: Date) => boolean;
  // ── Durum ───────────────────────────────────────────────────
  disabled?: boolean;
  readOnly?: boolean;
  error?: boolean;
  // ── Görünüm ─────────────────────────────────────────────────
  size?: InputSize;
  width?: string | number;
  margin?: string | number;
  clearable?: boolean;
  tabIndex?: number;
  assistiveText?: string;
  // ── Olaylar (MUI DatePickerProps isimleri) ───────────────────
  onChange: (date: Date | null) => void;
  onOpen?: () => void;
  onClose?: () => void;
  onError?: (error: boolean) => void;
}


export interface TebRadioButtonProps {
  id: string;
  name?: string;
  label: string;
  checked?: boolean;
  error?: boolean;
  disabled?: boolean;
  tabIndex?: number;
  readonly?: boolean;
  style?: React.CSSProperties;
  onChange?: (value: boolean) => void;
}
export enum DrawerPosition {
  left = 'left',
  right = 'right',
  top = 'top',
  bottom = 'bottom',
}

export interface TebDrawerProps {
  id?: string;
  open?: boolean;
  defaultOpen?: boolean;
  position?: DrawerPosition;
  onToggle?: (open: boolean) => void;
  children: React.ReactNode;
  showHandle?: boolean;
  handle?: (toggleDrawer: () => void) => React.ReactNode;
  width?: string;
  height?: string;
  style?: React.CSSProperties;
  disablePortal?: boolean;
  hasLayoutSpace?: boolean;
  dismissable?: boolean;
} 

export interface TebMenuHandlerProps {
  onClick: (toggled: boolean) => void;
  isToggled?: boolean;
}

export enum NotificationType {
  INFO = 'info',
  ERROR = 'error',
  PROMPT = 'prompt',
  SUCCESS = 'success',
  WARNING = 'warning',
  TERMINATE = 'terminate',
} 

export interface TebNotificationDialogProps {
  id?: string;
  open?: boolean;
  title?: string;
  type?: NotificationType;
  closeable?: boolean;
  draggable?: boolean;
  hideBackdrop?: boolean;
  width?: string | number;
  height?: string | number;
  children?: string | JSX.Element | JSX.Element[];
  primaryActionLabel?: string;
  secondaryActionLabel?: string;
  onPrimaryAction?: () => void;
  onSecondaryAction?: () => void;
  onClose?: (visible: boolean) => void;
} 

export interface CurrencySuffixProps {
  id?: string;
  size: InputSize;
  type: NumericType;
  fixedCurrency?: boolean;
  defaultCurrency?: CurrencyType;
  disabled?: boolean;
} 

// Props için tip tanımı
export interface TebNumericProps {
  id: string;
  tabIndex: number;
  header?: string;
  numericType: NumericType;
  precision: number;
  value?: number; // value artık number olarak alınacak
  maxLength: number;
  width?: string | number;
  margin?: string | number;
  onLeave?: (value: number | undefined) => void;
  error?: boolean;
  helperText?: string;
  size: InputSize;
  disabled?: boolean;
  style?: React.CSSProperties;
  variant: NumericVariant;
  isBackGroundTransparent?: boolean;
  hasDot?: boolean;
  onKeyDown?: (value: keytype) => void;
  fixedCurrency?: boolean;
  defaultCurrency?: CurrencyType;
} 

export interface TebNumericHandles {
  clear: () => void;
} 

export interface AskLunaProps {
  id: string;
  token: string;
  environment: 'prod' | 'test' | 'development';
  location?: 'HEADER' | 'FOOTER';
} 