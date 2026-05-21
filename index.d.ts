
declare module 'basic-ui-lib' {

import React from 'react';
import { AgGridReact,AgGridReactProps } from 'ag-grid-react';
import type { CSSProperties } from 'react';
import type {
  AutocompleteChangeDetails,
  AutocompleteChangeReason,
  AutocompleteInputChangeReason,
} from '@mui/base/useAutocomplete/useAutocomplete'; 

  export interface TebDataGridEnterpriseProps extends AgGridReactProps {
    style?: CSSProperties;
    [key: string]: any;
  }
  export const TebDataGridEnterprise: React.ForwardRefExoticComponent<TebDataGridEnterpriseProps & React.RefAttributes<AgGridReact>>;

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

  export type Variants = 'contained' | 'outlined';

  export interface TebButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: Variants;
    label: string;
    onClick: () => void;
  }
  export const TebButton: React.FC<TebButtonProps>; 


export enum InputSize {
  small = 'small',
  medium = 'medium',
  large = 'large',
} 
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
  export const TebAutoComplete: React.FC<TebAutoCompleteProps<any>>; // Placeholder for actual props



export interface TreeNode {
  id: string;
  name: string;
  parentId?: string;
  children?: TreeNode[];
}

export interface TreeItemClickPayload {
  id: string;
  name: string;
  selected: boolean | null;
}

export interface TebTreeViewProps {
  /** Tree data – supports unlimited nesting */
  data: TreeNode[];
  /** Tab index forwarded to each focusable row */
  tabIndex?: number;
  /** When true, checkboxes (20×20 px) are shown before each label */
  hasCheckbox?: boolean;
  /**
   * When true, clicking a node calls onLoadChildren to fetch its children
   * and injects them into the tree dynamically. Default: false
   */
  loadChildrenDynamically?: boolean;
  /** Called when loadChildrenDynamically is true and a node is clicked; must return the children to inject */
  onLoadChildren?: (node: TreeNode) => TreeNode[];
  /** Fired whenever any row is clicked; returns id, name and selected state */
  onTreeItemClicked?: (payload: TreeItemClickPayload) => void;
  /** Fired ONLY when a checkbox is toggled; receives all currently-selected nodes */
  onTreeItemSelected?: (selectedItems: TreeNode[]) => void;
  /** When true, shows box shadow and rounded border around the tree. Default: true */
  hasBorder?: boolean;
}
export const TebTreeView: React.FC<TebTreeViewProps>;

export enum HeaderVariant {
    default = 'default',
    shadowed = 'shadowed',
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

  export const TebRichHeader: React.FC<TebRichHeaderProps>;

}

declare module '*.scss' {
  const styles: { [className: string]: string };
  export default styles;
}

declare module '*.css' {
  const styles: { [className: string]: string };
  export default styles;
}
