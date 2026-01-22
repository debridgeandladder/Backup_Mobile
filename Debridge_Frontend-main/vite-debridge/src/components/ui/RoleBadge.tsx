import React from 'react';
import {
  LockKeyhole,
  User, User2Icon, Wrench } from 'lucide-react';
import { USER_ROLES } from '@/constants';

interface RoleBadgeProps {
  role: string;
}

const RoleBadge: React.FC<RoleBadgeProps> = ({ role }) => {
  const getIcon = (role: string) => {
    switch (role) {
      case USER_ROLES.PROVIDER:
        return <Wrench className="h-4 w-4" />;
      case USER_ROLES.ADMIN:
        return <div className="flex relative items-center space-x-1">
          <User2Icon className="h-4 w-4" />
          <LockKeyhole className="h-3 w-3 absolute right-0 bottm-0 translate-x-1/2 bg-white rounded-full p-[1px] translate-y-1/2" />
        </div>
      default:
        return <User className="h-4 w-4" />;
    }
  };

  return (
    <div className="flex items-center gap-2">
      {getIcon(role)}
      <span className="capitalize text-sm">{role.replace('_', ' ')}</span>
    </div>
  );
};

export default RoleBadge;
