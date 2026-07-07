import { useMediaQuery } from 'react-responsive';

export const PC_BREAKPOINT = 768;

export function useIsPc(): boolean {
  return useMediaQuery({ minWidth: PC_BREAKPOINT });
}

export function matchPc(): boolean {
  return window.matchMedia(`(min-width: ${PC_BREAKPOINT}px)`).matches;
}
