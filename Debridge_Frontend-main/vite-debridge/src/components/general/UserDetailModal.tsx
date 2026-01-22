import React from 'react';
import { User, Mail, Calendar, Clock, Edit, Trash2, ChevronRight } from 'lucide-react';
import { User as UserType } from '@/types';
import { Button, Avatar, RoleBadge, StatusChip, Modal } from '@/components/ui/';
import { useProviderTags } from '@/hooks/useProviderTags';
import { formatDate } from '@/lib/utils';

interface UserDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: UserType | null;
  onToggleStatus: (id: string) => void;
  onApproveKYC: (id: string) => void;
  onRejectKYC: (id: string) => void;
  onDelete: (id: string) => void;
  onModify: (id: string) => void;
  onNavigateToStats?: (id: string) => void;
}

const getNameParts = (fullName: string) => {
  const parts = fullName.trim().split(' ');
  const firstname = parts[0] || '';
  const lastname = parts.slice(1).join(' ') || '';
  return { firstname, lastname };
};

export const UserDetailModal: React.FC<UserDetailModalProps> = ({
  isOpen,
  onClose,
  user,
  onToggleStatus,
  onApproveKYC,
  onRejectKYC,
  onDelete,
  onModify,
  onNavigateToStats,
}) => {
  const { data: providerTags } = useProviderTags(user?.id || '');

  if (!user) return null;

  const serviceTag = providerTags?.[0]?.service_tags;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="User Details"
      size="lg"
    >
      <div className="space-y-6">
        {/* User Info Card */}
        <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
          <div className="flex items-center space-x-4">
            <Avatar
              {...getNameParts(user.name)}
              photoUrl={user.avatar}
              size="xl"
            />
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <User className="h-5 w-5 text-gray-500" />
                <h3 className="text-xl font-display font-semibold text-text-heading-light dark:text-text-heading-dark">
                  {user.name}
                </h3>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-gray-500" />
                <p className="text-text-sub-light dark:text-text-sub-dark">{user.email}</p>
              </div>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-4">
            <div className="flex items-center space-x-2">
              <span className="text-sm font-medium text-text-paragraph-light dark:text-text-paragraph-dark">Role:</span>
              <RoleBadge role={user.role} />
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-sm font-medium text-text-paragraph-light dark:text-text-paragraph-dark">Status:</span>
              <StatusChip status={user.status} />
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-sm font-medium text-text-paragraph-light dark:text-text-paragraph-dark">Phone:</span>
              <span className="text-text-sub-light dark:text-text-sub-dark">{user.phone_number}</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-sm font-medium text-text-paragraph-light dark:text-text-paragraph-dark">Email Verified:</span>
              <span className={`text-sm ${user.emailverified ? 'text-green-600' : 'text-red-600'}`}>
                {user.emailverified ? '✓ Yes' : '✗ No'}
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-sm font-medium text-text-paragraph-light dark:text-text-paragraph-dark">Phone Verified:</span>
              <span className={`text-sm ${user.phoneverified ? 'text-green-600' : 'text-red-600'}`}>
                {user.phoneverified ? '✓ Yes' : '✗ No'}
              </span>
            </div>
          </div>
        </div>

        {/* Provider Service Tag */}
        {user.role === 'service_provider' && (
          <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-medium text-text-paragraph-light dark:text-text-paragraph-dark">
                  Service Tag
                </h4>
                <p className="text-text-sub-light dark:text-text-sub-dark">
                  {serviceTag ? serviceTag.name : 'No service tag assigned'}
                </p>
              </div>
              <Button
                onClick={() => onNavigateToStats?.(user.id)}
                size="sm"
                className="flex items-center space-x-1"
              >
                <span>View Stats</span>
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        )}

        {/* KYC Section */}
        <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium text-text-paragraph-light dark:text-text-paragraph-dark">
                KYC Verification
              </h4>
              <p className="text-text-sub-light dark:text-text-sub-dark">
                Status: <StatusChip status={user.kycStatus} />
              </p>
            </div>
            {user.kycStatus === 'pending' && (
              <div className="space-x-2">
                <button
                  onClick={() => onApproveKYC(user)}
                  className="px-3 py-1 bg-green-600 text-white rounded text-sm hover:bg-green-700"
                >
                  Approve
                </button>
                <button
                  onClick={() => onRejectKYC(user)}
                  className="px-3 py-1 bg-red-600 text-white rounded text-sm hover:bg-red-700"
                >
                  Reject
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Account Details */}
        <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center space-x-2">
              <Calendar className="h-4 w-4 text-gray-500" />
              <div>
                <p className="text-sm font-medium text-text-paragraph-light dark:text-text-paragraph-dark">Member Since</p>
                <p className="text-text-sub-light dark:text-text-sub-dark">{formatDate(user.createdAt)}</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Clock className="h-4 w-4 text-gray-500" />
              <div>
                <p className="text-sm font-medium text-text-paragraph-light dark:text-text-paragraph-dark">Last Login</p>
                <p className="text-text-sub-light dark:text-text-sub-dark">{user.lastLogin ? formatDate(user.lastLogin) : 'Never'}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex justify-end space-x-2 pt-6 border-t border-gray-200 dark:border-gray-700">
          <Button
            variant="ghost"
            onClick={onClose}
          >
            Close
          </Button>
          <Button
            variant="ghost"
            onClick={() => onModify(user.id)}
          >
            <Edit className="h-4 w-4 mr-1" />
            <span>Modify</span>
          </Button>
          <Button
            onClick={() => onToggleStatus(user)}
          >
            {user.status === 'active' ? 'Deactivate' : 'Activate'}
          </Button>
          <Button
            variant="danger"
            onClick={() => onDelete(user.id)}
          >
            <Trash2 className="h-4 w-4 mr-1" />
            <span>Delete</span>
          </Button>
        </div>
      </div>
    </Modal >
  );
};


export default UserDetailModal
