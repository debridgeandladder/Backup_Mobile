import React from 'react';
import { cn } from '@/lib/utils';
import { getStatusColor } from '@/lib/utils';

interface StatusChipProps {
  status: string;
  className?: string;
}

const StatusChip: React.FC<StatusChipProps> = ({ status, className }) => {
  const statusColor = getStatusColor(status);
  
  return (
    <span className={cn('status-chip', statusColor, className)}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
};

export default StatusChip;