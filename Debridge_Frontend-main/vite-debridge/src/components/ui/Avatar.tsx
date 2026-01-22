import React from 'react';
import { cn } from '@/lib/utils';

export type AvatarSize = 'sm' | 'md' | 'lg' | 'xl';

interface AvatarProps {
  firstname: string;
  lastname?: string;
  photoUrl?: string;
  size?: AvatarSize;
  className?: string;
}

const sizeMap: Record<AvatarSize, { size: string; fontSize: string }> = {
  sm: { size: 'h-8 w-8', fontSize: 'text-xs' },
  md: { size: 'h-10 w-10', fontSize: 'text-sm' },
  lg: { size: 'h-12 w-12', fontSize: 'text-base' },
  xl: { size: 'h-16 w-16', fontSize: 'text-lg' },
};

const Avatar: React.FC<AvatarProps> = ({
  firstname = '',
  lastname = '',
  photoUrl,
  size = 'md',
  className,
}) => {
  const { size: avatarSize, fontSize } = sizeMap[size];

  // Generate initials from firstname and lastname
  const getInitials = () => {
    const firstInitial = firstname.charAt(0)?.toUpperCase() || '';
    const lastInitial = lastname?.charAt(0)?.toUpperCase() || '';
    return firstInitial + lastInitial;
  };

  const initials = getInitials();

  return (
    <div
      className={cn(
        'rounded-full bg-primary flex items-center justify-center overflow-hidden',
        avatarSize,
        className
      )}
    >
      {photoUrl ? (
        <img
          src={photoUrl}
          alt={`${firstname} ${lastname}`}
          className="w-full h-full object-cover"
        />
      ) : (
        <span className={cn('text-white font-medium', fontSize)}>
          {initials}
        </span>
      )}
    </div>
  );
};

export default Avatar;
