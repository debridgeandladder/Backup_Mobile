import React from 'react';
import { useTheme } from '@/hooks';

interface AuthLayoutProps {
  children: React.ReactNode;
}

export const AuthLayout: React.FC<AuthLayoutProps> = ({ children }) => {
  useTheme()
  return (
    <div className="min-h-screen  bg-background-light dark:bg-background-dark flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center flex items-center justify-between flex-col">
          <div className="w-max border-t card rounded-2xl z-10 relative space-x-2 mb-1 p-3">
            <img src="/BridgeX-Big-Logo.png" className="rounded-xl drop-shadow-xl shadow-xl size-48" />
          </div>
          <p className="text-text-sub-light dark:text-text-sub-dark mt-4 ">BridgeX Control Panel</p>
        </div>
        <div className="card p-8 pt-40 -mt-32">{children}</div>
      </div>
    </div>
  );
};

export default AuthLayout; 
