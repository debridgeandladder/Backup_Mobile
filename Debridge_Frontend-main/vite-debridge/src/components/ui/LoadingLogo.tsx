import React from 'react';
import LoadingSpinner from './LoadingSpinner';

interface LoadingLogoProps {
  message?: string;
}

export const LoadingLogo: React.FC<LoadingLogoProps> = ({
  message = 'Loading...'
}) => {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <div className="animate-pulse">
        <img
          src="/BridgeX-Big-Logo.png"
          alt="BridgeX Logo"
          className="w-16 h-16 rounded-full"
        />
      </div>
      <div className="flex flex-row justify-center gap-2 items-center">
        <LoadingSpinner size="sm" />
        <p className="text-sm text-text-sub-light dark:text-text-sub-dark flex flex-row gap-2 justify-center">
          {message}
        </p>
      </div>
    </div>
  );
};

export default LoadingLogo;
