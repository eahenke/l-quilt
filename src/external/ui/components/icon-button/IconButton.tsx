import type { ComponentProps, ReactNode } from 'react';
import { Button } from '../core/button';
import { Tooltip, TooltipContent, TooltipTrigger } from '../core/tooltip';

export type IconButtonProps = ComponentProps<typeof Button> & {
  icon: ReactNode;
  tooltip?: string;
};

export const IconButton = ({
  icon,
  tooltip,
  ...buttonProps
}: IconButtonProps) => {
  const IconButton = (
    <Button variant="ghost" size="icon" aria-label={tooltip} {...buttonProps}>
      {icon}
    </Button>
  );

  if (tooltip) {
    return (
      <Tooltip>
        <TooltipTrigger asChild>{IconButton}</TooltipTrigger>
        <TooltipContent>
          <span>{tooltip}</span>
        </TooltipContent>
      </Tooltip>
    );
  }

  return IconButton;
};
