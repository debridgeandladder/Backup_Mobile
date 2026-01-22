import React from 'react';
import {
  Check,
  Lock,
  MoreVertical, Eye, XCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Popover from '@/components/ui/Popover';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import { useActivateUser,
  useDeactivateUser,
  usePromoteUserToAdmin } from '@/hooks';
import { Modal } from '../ui';

interface UserActionsDropdownProps {
  user_id: string;
  name: string;
  active: boolean;
  isAdmin: boolean;
  loading?: boolean;
}

const UserActionsDropdown: React.FC<UserActionsDropdownProps> = ({
  user_id,
  name,
  active,
  isAdmin,
  loading = false,
}) => {
  const navigate = useNavigate();
  const deactviateUserMutation = useDeactivateUser();
  const activeUserMutation = useActivateUser();
  const promoteUserToAdminMutation = usePromoteUserToAdmin();
  const handleView = () => {
    navigate(`/users/${user_id}`);
  };

  const handleDeactivate = async (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent row navigation
    if (!user_id) return;
    if (!window.confirm('Are you sure you want to deactivate this user?')) return;
    deactviateUserMutation.mutate(user_id);
  };

  const handleActivate = async (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent row navigation
    if (!user_id) return;
    activeUserMutation.mutate(user_id);
  };

  const handleMakeAdmin = () => {
    promoteUserToAdminMutation.mutate(user_id);
  };

  if (loading || deactviateUserMutation.isPending || activeUserMutation.isPending || promoteUserToAdminMutation.isPending) {
    return <LoadingSpinner size="lg" />;
  }

  return (
    <>
      <Popover
        placement="bottom"
        trigger={
          <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md transition-colors">
            <MoreVertical className="h-4 w-4 text-gray-500" />
          </button>
        }
      >
        <div className="w-48 py-1">
        
          <button
            onClick={handleView}
            className="flex items-center w-full px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
          >
            <Eye className="h-4 w-4 mr-3 text-current" />
            View Profile
          </button>

          {!isAdmin && (
            <button
              onClick={handleMakeAdmin}
              className="flex items-center w-full px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
            >
              <Lock className="h-4 w-4 mr-3 text-current" />
              Make Admin
            </button>
          )}
          <button
            onClick={active ? handleDeactivate : handleActivate}
            className={`flex items-center w-full px-4 py-2 text-sm ${active ? 
              'text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20' 
              :
              'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'}`}
          >
            {active ? (
              <XCircle className="h-4 w-4 mr-3 text-current" />
            ) : (
              <Check className="h-4 w-4 mr-3 text-current" />
            )}  
            {active ? 'Deactivate' : 'Activate'} Account
          </button>
        </div>
      </Popover>
      <Modal title={`Deactivate ${name}'s Account?`}>
      </Modal>
    </>
  );
};

export default UserActionsDropdown;



























































