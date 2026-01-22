import React from 'react';
import { cn } from '@/lib/utils';

interface CardProps extends React.ComponentProps<'div'> {
  children: React.ReactNode;
}

const Card: React.FC<CardProps> = ({ children, className, ...rest }) => {
  return (
    <div className={cn(
      'card bg-white',
      className
    )} {...rest}>
      {children}
    </div>
  );
};

export default Card;
