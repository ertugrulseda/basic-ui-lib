import React, { useEffect, useRef } from 'react';
import classnames from 'classnames';

import styles from './TebLayoutGrid.module.scss';
import { TebLayoutGridProps } from '../../utils';
import { GRID_ERROR_MESSAGES } from '../../utils';

const TebLayoutGrid: React.FC<TebLayoutGridProps> = ({
  size = 24,
  columns = 24,
  //xs,
  sm,
  md,
  lg,
  //xl,
  //xxl,
  container = false,
  child = false,
  children,
  spacing = '0px',
  rowSpacing = '0px',
  columnSpacing = '0px',
  alignment = 'stretch',
  justifyContent = 'start',
  span,
  wrap,
  order = 0,
  className = '',
  style = {},
  ...props
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  const validateResponsiveSpans = () => {
    if (!child) return;

    const breakpoints = { sm, md, lg };

    Object.entries(breakpoints).forEach(([breakpoint, value]) => {
      if (value !== undefined && value > columns) {
        throw new Error(
          GRID_ERROR_MESSAGES.RESPONSIVE_SPAN_EXCEEDS_COLUMNS(
            breakpoint,
            value,
            columns,
          ),
        );
      }
    });

    if (span) {
      if (typeof span === 'number') {
        if (span > columns) {
          throw new Error(
            GRID_ERROR_MESSAGES.SPAN_EXCEEDS_COLUMNS(span, columns),
          );
        }
      } else {
        Object.entries(span).forEach(([breakpoint, value]) => {
          if (value !== undefined && value! > columns) {
            throw new Error(
              GRID_ERROR_MESSAGES.RESPONSIVE_SPAN_EXCEEDS_COLUMNS(
                breakpoint,
                value,
                columns,
              ),
            );
          }
        });
      }
    }
  };

  const reverseOrder = (container: HTMLElement) => {
    if (wrap === 'wrap-reverse') {
      const children = Array.from(container.children);
      const totalChildren = children.length;

      children.forEach((child, index) => {
        (child as HTMLElement).style.order = `${totalChildren - index}`;
      });
    }
  };

  useEffect(() => {
    if (container && wrap === 'wrap-reverse' && containerRef.current) {
      reverseOrder(containerRef.current);
    }
  }, [wrap, container]);

  const setResponsiveProperty = (
    obj: Record<string, any>,
    prefix: string,
    value: any,
  ) => {
    if (value !== undefined) {
      obj[`--grid-${prefix}`] = value;
    }
  };

  const setResponsiveBreakpointProperties = (
    obj: Record<string, any>,
    prefix: string,
    responsiveValue: any,
  ) => {
    if (responsiveValue) {
      if (typeof responsiveValue === 'string') {
        setResponsiveProperty(obj, prefix, responsiveValue);
      } else {
        const breakpoints = ['sm', 'md', 'lg'];
        breakpoints.forEach((breakpoint) => {
          if (responsiveValue[breakpoint]) {
            obj[`--grid-${prefix}-${breakpoint}`] = responsiveValue[breakpoint];
          }
        });
      }
    }
  };

  validateResponsiveSpans();

  const getResponsiveSpan = () => {
    if (!child) return {};

    const baseSpan = span || size;
    const responsiveSpan: Record<string, number> = {};

    if (typeof baseSpan === 'number') {
      responsiveSpan['--grid-span'] = baseSpan;
    }

    const breakpoints = { sm, md, lg };
    Object.entries(breakpoints).forEach(([breakpoint, value]) => {
      if (value !== undefined) {
        responsiveSpan[`--grid-span-${breakpoint}`] = value;
      }
    });

    return responsiveSpan;
  };

  const getResponsiveGaps = () => {
    if (!container) return {};

    const responsiveGaps: Record<string, string> = {};

    setResponsiveBreakpointProperties(responsiveGaps, 'gap', spacing);
    setResponsiveBreakpointProperties(responsiveGaps, 'column-gap', rowSpacing);
    setResponsiveBreakpointProperties(responsiveGaps, 'row-gap', columnSpacing);

    return responsiveGaps;
  };

  const gridStyles: React.CSSProperties = {
    ...style,
    ...(container && { '--grid-total-columns': columns }),
    ...getResponsiveSpan(),
    ...getResponsiveGaps(),
    ...(order && { '--grid-order': order }),
    ...(container && alignment && { '--grid-align-items': alignment }),
    ...(container &&
      justifyContent && { '--grid-justify-content': justifyContent }),
    ...props,
  };

  const dataAttributes = {
    'data-container': container || undefined,
    'data-child': child || undefined,
    'data-nested': (container && child) || undefined,
  };

  return (
    <div
      ref={containerRef}
      className={classnames(styles.container, className)}
      style={gridStyles}
      {...props}
      {...dataAttributes}>
      {children}
    </div>
  );
};

export default TebLayoutGrid;