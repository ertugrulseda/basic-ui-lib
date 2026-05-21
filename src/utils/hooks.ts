import {
  useCallback,
  useState,
  useLayoutEffect,
  RefObject,
  useEffect,
} from 'react';
import {
  calculatePopoverPosition,
  type AnchorRect,
  type PopoverRect,
  type Viewport,
} from '../utils/popoverPositioning';

interface UsePopoverPositionProps {
  open: boolean;
  anchorRef: RefObject<HTMLElement | null>;
  popoverRef: RefObject<HTMLDivElement | null>;
  placement: string;
  offsetX: number;
  offsetY: number;
  isPopoverReady?: boolean;
}

interface UsePopoverPositionReturn {
  coords: { top: number; left: number } | null;
  effectiveSide: 'top' | 'bottom' | 'left' | 'right' | null;
}

export function usePopoverPosition({
  open,
  anchorRef,
  popoverRef,
  placement,
  offsetX,
  offsetY,
  isPopoverReady = false,
}: UsePopoverPositionProps): UsePopoverPositionReturn {
  const [coords, setCoords] = useState<{ top: number; left: number } | null>(
    null,
  );
  const [effectiveSide, setEffectiveSide] = useState<
    'top' | 'bottom' | 'left' | 'right' | null
  >(null);

  const isAnchored = !!anchorRef?.current;

  const computePosition = useCallback(() => {
    if (!isAnchored || !popoverRef.current) return;
    const anchorEl = anchorRef!.current!;
    const a = anchorEl.getBoundingClientRect();
    const p = popoverRef.current.getBoundingClientRect();

    const anchorRect: AnchorRect = {
      top: 
a.top
,
      left: a.left,
      right: a.right,
      bottom: a.bottom,
      width: a.width,
      height: a.height,
    };

    const popoverRect: PopoverRect = {
      width: p.width,
      height: p.height,
    };

    const viewport: Viewport = {
      width: document.documentElement.clientWidth,
      height: document.documentElement.clientHeight,
    };

    const result = calculatePopoverPosition(
      placement,
      anchorRect,
      popoverRect,
      viewport,
      offsetX,
      offsetY,
    );

    setCoords(result.position);
    setEffectiveSide(result.side);
  }, [anchorRef, isAnchored, offsetX, offsetY, placement, popoverRef]);

  useLayoutEffect(() => {
    if (!open || !isAnchored || !isPopoverReady) return;
    const update = () => computePosition();
    const scheduleUpdate = () => {
      requestAnimationFrame(() => requestAnimationFrame(update));
    };
    scheduleUpdate();

    const pop = popoverRef.current;
    const anchorEl = anchorRef!.current!;

    const RO = (window as any).ResizeObserver;
    const ro = RO
      ? new RO(() => {
          requestAnimationFrame(update);
        })
      : null;
    ro && pop && ro.observe(pop);
    ro && anchorEl && ro.observe(anchorEl);

    const onScroll = () => scheduleUpdate();
    const onResize = () => scheduleUpdate();
    window.addEventListener('scroll', onScroll, true);
    window.addEventListener('resize', onResize);

    return () => {
      ro && ro.disconnect();
      window.removeEventListener('scroll', onScroll, true);
      window.removeEventListener('resize', onResize);
    };
  }, [
    open,
    isAnchored,
    isPopoverReady,
    computePosition,
    anchorRef,
    popoverRef,
  ]);
  return { coords, effectiveSide };
}

export const useClickOutside = (
  refs: RefObject<HTMLElement>[] | RefObject<HTMLElement>,
  handler: () => void,
  isActive = true,
) => {
  useEffect(() => {
    if (!isActive) return;

    const handleClick = (event: MouseEvent) => {
      const refsArray = Array.isArray(refs) ? refs : [refs];
      const isOutside = refsArray.every((ref) => {
        return !ref.current?.contains(event.target as Node);
      });

      if (isOutside) {
        handler();
      }
    };

    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [refs, handler, isActive]);
}; 