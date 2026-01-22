import React from 'react';
import { NavLink, } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  FileText,
  Tags,
  LogOut,
  ClipboardList,  // NEW
} from 'lucide-react';
import { useLogout } from '@/hooks/useAuth';
import { ROUTES } from '@/constants';

const navigation = [
  { name: 'Dashboard', href: ROUTES.DASHBOARD, icon: LayoutDashboard },
  { name: 'Users', href: ROUTES.USERS, icon: Users },
  { name: 'Leads', href: ROUTES.LEADS, icon: FileText },
  { name: 'Service Tags', href: ROUTES.TAGS, icon: Tags },
  { name: 'Audit Tray', href: ROUTES.AUDIT_TRAY, icon: ClipboardList },  // NEW
];

export const Sidebar: React.FC = () => {
  const logoutMutation = useLogout();

  const handleLogout = () => {
    logoutMutation.mutate();
  };

  return (
    <div className="flex h-full w-64 flex-col bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700">
      {/* Logo */}
      <div className="flex items-center justify-center h-16 px-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center space-x-1">
          <div className='p-2 rounded-full border-b bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-700 '>
            <img src='BridgeX-Big-Logo.png' className='size-16 rounded-full' />
          </div>
          <h1 className="text-xl font-display font-bold text-text-heading-light dark:text-text-heading-dark">
            BridgeX
          </h1>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-2 py-4 space-y-1">
        <div className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider px-4 py-2">
          Main
        </div>
        {navigation.map((item) => (
          <NavLink
            key={item.name}
            to={item.href}
            className={({ isActive }) =>
              `sidebar-link ${isActive ? 'active' : ''}`
            }
          >
            <item.icon className="mr-3 h-5 w-5" />
            {item.name}
          </NavLink>
        ))}
      </nav>

      {/* User section */}
      <div className="border-t border-gray-200 dark:border-gray-700 p-4 space-y-2">
        <button
          onClick={handleLogout}
          className="sidebar-link w-full text-error hover:text-red-600 dark:hover:text-red-400"
        >
          <LogOut className="mr-3 h-5 w-5" />
          Logout
        </button>
      </div>
    </div>
  );
};
