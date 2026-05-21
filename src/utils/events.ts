
export const propagate = (event: React.UIEvent, enabled: boolean): void => {
  enabled && event.stopPropagation();
};

export const preventAction = (event: React.UIEvent, enabled: boolean): void => {
  enabled && event.preventDefault();
};

export const handleEvent = (
  e: React.UIEvent,
  shouldPropagate: boolean,
  shouldPrevent: boolean,
): void => {
  propagate(e, shouldPropagate);
  preventAction(e, shouldPrevent);
}; 

