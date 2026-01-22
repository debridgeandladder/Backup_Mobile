import React from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Header } from './Header';

export const Layout: React.FC = () => {
  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark">
      <div className="flex h-screen">
        <Sidebar />
        <div className="flex-1 flex flex-col overflow-hidden">
          <Header />
           <main className="flex-1 overflow-auto">
              <div className="px-6 pt-8 !pb-20">
               <Outlet />
             </div>
           </main>
        </div>
      </div>
    </div>
  );
};
