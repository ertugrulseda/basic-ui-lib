export type PlacementSide = 'top' | 'bottom' | 'left' | 'right';
export type PlacementAlign = 'start' | 'end' | undefined;
export type Placement =
  `${PlacementSide}${PlacementAlign extends undefined ? '' : `-${PlacementAlign}`}`;

export interface Position {
  top: number;
  left: number;
}

export interface AnchorRect {
  top: number;
  left: number;
  right: number;
  bottom: number;
  width: number;
  height: number;
}

export interface PopoverRect {
  width: number;
  height: number;
}

export interface Viewport {
  width: number;
  height: number;
}

export interface PlacementResult {
  position: Position;
  side: PlacementSide;
}

export function parsePlacement(
  placement: string,
): [PlacementSide, PlacementAlign] {
  const [side, align] = placement.split('-') as [PlacementSide, PlacementAlign];
  return [side, align];
}

export function checkOverflow(
  position: Position,
  popoverRect: PopoverRect,
  viewport: Viewport,
): boolean {
  const right = position.left + popoverRect.width;
  const bottom = 
position.top
 + popoverRect.height;
  return (
    position.left < 0 ||
    
position.top
 < 0 ||
    right > viewport.width ||
    bottom > viewport.height
  );
}

export function calculatePosition(
  side: PlacementSide,
  align: PlacementAlign,
  anchorRect: AnchorRect,
  popoverRect: PopoverRect,
  offsetX: number,
  offsetY: number,
): Position {
  const totalOffsetX = offsetX + 4;
  const totalOffsetY = offsetY + 4;

  console.log('offsetValues', offsetX, offsetY);

  if (side === 'top') {
    const top = 
anchorRect.top
 - popoverRect.height - totalOffsetY;
    const left =
      align === 'end'
        ? anchorRect.right - popoverRect.width + offsetX
        : align === 'start'
          ? anchorRect.left + offsetX
          : anchorRect.left +
            (anchorRect.width - popoverRect.width) / 2 +
            offsetX;
    return { top, left };
  }

  if (side === 'bottom') {
    const top = anchorRect.bottom + totalOffsetY;
    const left =
      align === 'end'
        ? anchorRect.right - popoverRect.width + offsetX
        : align === 'start'
          ? anchorRect.left + offsetX
          : anchorRect.left +
            (anchorRect.width - popoverRect.width) / 2 +
            offsetX;
    return { top, left };
  }

  if (side === 'left') {
    const left = anchorRect.left - popoverRect.width - totalOffsetX;
    const top =
      align === 'end'
        ? anchorRect.bottom - popoverRect.height + offsetY
        : align === 'start'
          ? 
anchorRect.top
 + offsetY
          : 
anchorRect.top
 +
            (anchorRect.height - popoverRect.height) / 2 +
            offsetY;
    return { top, left };
  }

  const left = anchorRect.right + totalOffsetX;
  const top =
    align === 'end'
      ? anchorRect.bottom - popoverRect.height + offsetY
      : align === 'start'
        ? 
anchorRect.top
 + offsetY
        : 
anchorRect.top
 +
          (anchorRect.height - popoverRect.height) / 2 +
          offsetY;
  return { top, left };
}

export function getOppositeSide(side: PlacementSide): PlacementSide {
  const opposite: Record<PlacementSide, PlacementSide> = {
    top: 'bottom',
    bottom: 'top',
    left: 'right',
    right: 'left',
  };
  return opposite[side];
}

export function clampPosition(
  position: Position,
  popoverRect: PopoverRect,
  viewport: Viewport,
  margin: number = 4,
): Position {
  const clampedLeft = Math.max(
    margin,
    Math.min(position.left, viewport.width - popoverRect.width - margin),
  );
  const clampedTop = Math.max(
    margin,
    Math.min(
position.top
, viewport.height - popoverRect.height - margin),
  );
  return { top: clampedTop, left: clampedLeft };
}

export function calculatePopoverPosition(
  placement: string,
  anchorRect: AnchorRect,
  popoverRect: PopoverRect,
  viewport: Viewport,
  offsetX: number = 8,
  offsetY: number = 8,
): PlacementResult {
  const [side, align] = parsePlacement(placement);

  const initialPosition = calculatePosition(
    side,
    align,
    anchorRect,
    popoverRect,
    offsetX,
    offsetY,
  );

  if (checkOverflow(initialPosition, popoverRect, viewport)) {
    const oppositeSide = getOppositeSide(side);
    const oppositePosition = calculatePosition(
      oppositeSide,
      align,
      anchorRect,
      popoverRect,
      offsetX,
      offsetY,
    );

    if (
      !checkOverflow(oppositePosition, popoverRect, viewport) ||
      (checkOverflow(oppositePosition, popoverRect, viewport) &&
        checkOverflow(initialPosition, popoverRect, viewport))
    ) {
      return {
        position: oppositePosition,
        side: oppositeSide,
      };
    }
  }

  return {
    position: initialPosition,
    side,
  };
}

export function mapSideToCaretDirection(
  side: PlacementSide,
): 'up' | 'down' | 'left' | 'right' {
  if (side === 'top') return 'down';
  if (side === 'bottom') return 'up';
  if (side === 'left') return 'right';
  if (side === 'right') return 'left';
  return 'up';
} 

