export interface InputState {
  disabled: boolean;
  error: boolean;
  size?: InputSize;
}

export interface InputStyle {
  width: string | number;
  color: string;
  zIndex: number;
  margin?: string | number;
} 

export enum InputSize {
  small = 'small',
  medium = 'medium',
  large = 'large',
}

export enum AutoCompleteVariant {
  default = 'default',
  light = 'light',
} 

export type MuiSize = 'small' | 'medium' | undefined;

export type {
  // Grid core
  GridOptions,
  GridApi,
  GridState,
  GridReadyEvent,
  // Column definitions
  ColDef,
  ColGroupDef,
  ColTypeDef,
  ColTypeDefs,
  // Column state
  Column,
  ColumnGroup,
  ColumnState,
  ApplyColumnStateParams,
  // Row node
  IRowNode,
  RowPinnedType,
  // Events
  CellClickedEvent,
  CellValueChangedEvent,
  RowClickedEvent,
  RowDoubleClickedEvent,
  SelectionChangedEvent,
  FilterChangedEvent,
  SortChangedEvent,
  SortModelItem,
  // Value callbacks
  ValueGetterParams,
  ValueSetterParams,
  ValueFormatterParams,
  ValueParserParams,
  // Cell renderer / editor
  ICellRendererParams,
  ICellEditorParams,
  // Cell range (enterprise)
  CellRange,
  CellRangeParams,
  // Data transactions
  RowDataTransaction,
  RowNodeTransaction,
  ServerSideTransaction,
  ServerSideTransactionResult,
  // Datasources
  IDatasource,
  IGetRowsParams,
  IServerSideDatasource,
  IServerSideGetRowsParams,
  IServerSideGetRowsRequest,
  // Filter types
  IFilterParams,
  TextFilterModel,
  NumberFilterModel,
  DateFilterModel,
  // Cell editor params
  ILargeTextEditorParams,
  INumberCellEditorParams,
  ISelectCellEditorParams,
  ITextCellEditorParams,
  // UI definitions
  MenuItemDef,
  SideBarDef,
  ToolPanelDef,
  // Export
  CsvExportParams,
  ExcelExportParams,
} from 'ag-grid-community';

export type Variants = 'contained' | 'outlined'
export type CheckState = "checked" | "indeterminate" | "unchecked";
export enum HeaderVariant {
  default = 'default',
  shadowed = 'shadowed',
  filled = 'filled',
} 

export type TebComboBoxOption = {
  id: string;
  selected: boolean;
  label: string;
}; 

export type ChipVariant = 'default' | 'selected'; 

export enum InputType {
  button = 'button',
  submit = 'submit',
  reset = 'reset',
  text = 'text',
  number = 'number',
  tel = 'tel',
  email = 'email',
  password = 'password',
  textarea = 'textarea',
}

export type keytype = { shiftKey: boolean; key: string };

export type PhoneMaskOutput = {
  formattedValue: string;
  formatLength: boolean;
  position: number;
  code: string;
};

export enum CardVariant {
  regular = 'regular',
  table = 'table',
  customer = 'customer',
  accordion = 'accordion',
} 

export enum ButtonType {
  button = 'button',
  submit = 'submit',
  reset = 'reset',
} 

export enum ButtonVariant {
  primary = 'primary',
  secondary = 'secondary',
  text = 'text',
} 

export enum CurrencyType {
  TL = '₺',
  USD = '$',
  EUR = '€',
  GBP = '£',
} 

export enum NumericType {
  PC_ORAN = 'PC_ORAN',
  PC_FAIZ_ORAN = 'PC_FAIZ_ORAN',
  PC_KUR = 'PC_KUR',
  PC_PARITE = 'PC_PARITE',
  PC_TUTAR_BUYUK = 'PC_TUTAR_BUYUK',
  PC_TUTAR = 'PC_TUTAR',
  OTHER = 'OTHER',
} 

export enum EXCEPTKEYSFORTEBNUMERIC {
  Digit0 = '0',
  Digit1 = '1',
  Digit2 = '2',
  Digit3 = '3',
  Digit4 = '4',
  Digit5 = '5',
  Digit6 = '6',
  Digit7 = '7',
  Digit8 = '8',
  Digit9 = '9',
  Dot = '.',
  Comma = ',',
  Backspace = 'Backspace',
  Delete = 'Delete',
  ArrowRight = 'ArrowRight',
  ArrowLeft = 'ArrowLeft',
  Tab = 'Tab',
} 

export type CountryDetail = { code: string; format: string };

export type CountryDetails = {
  [key: string]: CountryDetail;
}; 

export enum NumericVariant {
  default = 'default',
  standart = 'standart',
} 