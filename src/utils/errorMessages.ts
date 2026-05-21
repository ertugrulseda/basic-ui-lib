export const GRID_ERROR_MESSAGES = {
  SPAN_EXCEEDS_COLUMNS: (span: number, columns: number) =>
    `span (${span}) cannot exceed columns (${columns})`,
  RESPONSIVE_SPAN_EXCEEDS_COLUMNS: (
    breakpoint: string,
    value: number,
    columns: number,
  ) => `span.${breakpoint} (${value}) cannot exceed columns (${columns})`,
}; 