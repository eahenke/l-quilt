import type { ReactNode } from 'react';
import { TooltipProvider } from './core/tooltip';

export const UiComponentProvider = ({ children }: { children: ReactNode }) => {
  return <TooltipProvider>{children}</TooltipProvider>;
};
