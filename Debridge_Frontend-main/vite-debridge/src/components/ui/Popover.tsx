import React, { useEffect } from 'react';
import { Popover, PopoverButton, PopoverPanel } from '@headlessui/react';
import { cn } from '@/lib/utils';

interface PopoverProps {
  trigger: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  triggerClassName?: string;
  contentClassName?: string;
  placement?: 'top' | 'bottom' | 'left' | 'right';
  autoClose?: boolean;
  opened?: boolean;
}

const PopoverComponent: React.FC<PopoverProps> = ({
  trigger,
  children,
  className,
  triggerClassName,
  contentClassName,
  placement = 'bottom',
  opened: propOpened,
}) => {

  const [opened, setOpened] = React.useState(false);

  useEffect(() => {
    if (propOpened === undefined) return; 
    setOpened(propOpened);
  }, [propOpened, opened]);

  return (
    <Popover as='div' className={cn('relative', className)}>
      <PopoverButton as='div' onClick={() => setOpened(true)} className={cn(triggerClassName)}>
        {trigger}
      </PopoverButton>
      <PopoverPanel 
        portal
        //hidden={!opened}
        //onClick={opened === undefined && (() => setOpened(false))}
        anchor={placement}
        className={cn(
          'absolute z-50 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700',
          //getPlacementClasses(),
          contentClassName
        )}
      >
        {children}
      </PopoverPanel>
    </Popover >
  );
};

export default PopoverComponent;
