import type React from 'react';
import { cn } from '../../lib/utils';
import { useState } from 'react';
import Chrome, { ChromeInputType } from '@uiw/react-color-chrome';
import { hexToHsva, hsvaToHex, type ColorResult } from '@uiw/color-convert';
import { GithubPlacement } from '@uiw/react-color-github';
import { Popover, PopoverContent, PopoverTrigger } from '../core/popover';
import { Button } from '../core/button';

type InputColorProps = {
  className?: string;
  color: string;
  onChange: (color: string) => void;
};

export const InputColor = ({ className, onChange, color }: InputColorProps) => {
  const hsva = hexToHsva(color);

  const [open, setOpen] = useState(false);
  const [currentColor, setCurrentColor] = useState(hsva);

  const handleColorChange = (colorResult: ColorResult) => {
    setCurrentColor(colorResult.hsva);
  };

  const reportChange = () => {
    onChange(hsvaToHex(currentColor));
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === 'Escape') {
      e.preventDefault();
      reportChange();
      setOpen(false);
    }
  };

  const handlePopoverChange = (isOpen: boolean) => {
    if (!isOpen) {
      reportChange();
    }
    setOpen(isOpen);
  };

  return (
    <Popover open={open} onOpenChange={handlePopoverChange}>
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          className={cn(className, 'cursor-pointer')}
          style={{ backgroundColor: color }}
        ></Button>
      </PopoverTrigger>
      <PopoverContent asChild side="right" align="start" sideOffset={10}>
        <Chrome
          color={currentColor}
          inputType={ChromeInputType.HEXA}
          onChange={handleColorChange}
          onKeyDown={handleKeyDown}
          placement={GithubPlacement.LeftTop}
        />
      </PopoverContent>
    </Popover>
  );
};
