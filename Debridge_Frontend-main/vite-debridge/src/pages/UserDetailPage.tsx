import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useUserById, useProviderById, useProviderTags, useProviderStats } from '@/hooks';
import { PageHeader, LoadingLogo, Avatar, StatusChip, RoleBadge, Button, Card } from '@/components/ui/';
import ProviderStatsSection from '@/components/general/ProviderStatsSection';
import { UserActivity } from '@/components/general';
import { formatDate } from '@/lib/utils';
import { User, Mail, Star, ChevronRight, CheckCircle, XCircle, Smartphone, RefreshCw, Facebook } from 'lucide-react';

export const UserDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const { user, isLoading } = useUserById(id);

  const { data: providerData } = useProviderById(id!);

  const { data: providerTags } = useProviderTags(user?.id || '');
  const serviceTag = providerTags?.[0]?.service_tags;

  const stats = useProviderStats('all', user?.id || '', providerData?.completed_jobs);

  const [showStats, setShowStats] = useState(false);

  const getNameParts = (fullName: string) => {
    const parts = fullName.trim().split(' ');
    const firstname = parts[0] || '';
    const lastname = parts.slice(1).join(' ') || '';
    return { firstname, lastname };
  };

  /**
   * Converts rating percentage (0-100) to a 5-star scale (0-5)
   * This represents the provider's overall rating based on completed jobs
   */
  const getRating = (ratingPercentage: string) => {
    const percentage = parseFloat(ratingPercentage) || 0;
    return (percentage / 20).toFixed(1); // Assuming 0-100 to 0-5
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <LoadingLogo />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="text-center py-12">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">User not found</h2>
        <Button
          onClick={() => navigate('/users')}
          variant="primary"
          className="mt-4"
        >
          Back to Users
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col lg:flex-row lg:space-x-6 space-y-6">
      <div className="flex-1 space-y-6">
       {/* Page Header */}
        <PageHeader
          title={`${user.name}'s Profile`}
          description="Detailed user information and account status"
          back="back"
        />

      {/* User Info Card */}
      <div className="card p-6">
        <div className="flex items-start space-x-6">
          <Avatar
            {...getNameParts(user.name)}
            photoUrl={user.avatar}
            size="xl"
          />
          <div className="flex-1 space-y-4">
            <div>
              <div className="flex items-center space-x-2 mb-2">
                <User className="h-5 w-5 text-gray-500" />
                <h2 className="text-2xl font-display font-bold text-text-heading-light dark:text-text-heading-dark">
                  {user.name}
                </h2>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-gray-500" />
                <p className="text-lg text-text-paragraph-light dark:text-text-paragraph-dark">
                  {user.email}
                </p>
              </div>
              {user.phone_number && (
                <div className="flex items-center space-x-2 mt-2">
                  <Smartphone className="h-4 w-4 text-gray-500" />
                  <p className="text-sm text-text-paragraph-light dark:text-text-paragraph-dark">
                    {user.phone_number}
                  </p>
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Role</p>
                <RoleBadge role={user.role} />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Status</p>
                <StatusChip status={user.status} />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Email Verified</p>
                {user.emailverified ? (
                  <div className="flex items-center space-x-1 text-green-600">
                    <CheckCircle className="h-4 w-4" />
                    <span className="text-sm">Verified</span>
                  </div>
                ) : (
                  <div className="flex items-center space-x-1 text-red-600">
                    <XCircle className="h-4 w-4" />
                    <span className="text-sm">Not Verified</span>
                  </div>
                )}
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Phone Verified</p>
                {user.phoneverified ? (
                  <div className="flex items-center space-x-1 text-green-600">
                    <CheckCircle className="h-4 w-4" />
                    <span className="text-sm">Verified</span>
                  </div>
                ) : (
                  <div className="flex items-center space-x-1 text-red-600">
                    <XCircle className="h-4 w-4" />
                    <span className="text-sm">Not Verified</span>
                  </div>
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-2">
              <div>
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Last Login</p>
                <p className="text-sm text-text-paragraph-light dark:text-text-paragraph-dark">
                  {user.lastLogin ? formatDate(user.lastLogin) : 'Never'}
                </p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Member Since</p>
                <p className="text-sm text-text-paragraph-light dark:text-text-paragraph-dark">
                  {formatDate(user.createdAt)}
                </p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Last Updated</p>
                <p className="text-sm text-text-paragraph-light dark:text-text-paragraph-dark">
                  {user.updated_at ? formatDate(user.updated_at) : 'N/A'}
                </p>
              </div>
            </div>

            {/* Social Accounts */}
            <div className="pt-2">
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">Connected Accounts</p>
              <div className="flex space-x-4">
                <div className="flex items-center space-x-2">
                  <RefreshCw className="h-4 w-4 text-gray-500" />
                  <span className="text-sm">
                    Google: {user.googleid ? (
                      <span className="text-green-600">Connected</span>
                    ) : (
                      <span className="text-gray-500">Not Connected</span>
                    )}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <Facebook className="h-4 w-4 text-gray-500" />
                  <span className="text-sm">
                    Facebook: {user.facebookid ? (
                      <span className="text-green-600">Connected</span>
                    ) : (
                      <span className="text-gray-500">Not Connected</span>
                    )}
                  </span>
                </div>
              </div>
            </div>
          </div>
         </div>
       </div>

       {/* User Activity */}
       <UserActivity userId={id!} />

       {/* Provider-specific Information */}
      {user.role === 'service_provider' && (
        <div className="space-y-6">
          {/* Service Tag */}
          <div className="card p-6">
            <h3 className="text-lg font-medium text-text-heading-light dark:text-text-heading-dark mb-4">
              Service Information
            </h3>
             <div className="flex items-center justify-between">
               <div>
                 <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Service Tag</p>
                 <p className="text-lg font-medium">{serviceTag?.name || 'No service tag assigned'}</p>
               </div>
                 <Button
                   onClick={() => setShowStats(!showStats)}
                   variant="secondary"
                   className="flex items-center space-x-2"
                 >
                   <span>{showStats ? 'Hide Stats' : 'View Stats'}</span>
                   <ChevronRight className="h-4 w-4" />
                 </Button>
             </div>
              <div className="mt-4 flex items-center justify-center space-x-2">
                <Star className="h-5 w-5 text-yellow-500 fill-current" />
                <span className="text-lg font-medium">{providerData ? getRating(providerData.rating_percentage) : 'N/A'}</span>
              </div>
              <div className="mt-2 text-center">
                <p className="text-sm text-gray-500 dark:text-gray-400">Completed Jobs</p>
                <p className="text-lg font-medium">{stats.jobsCompleted}</p>
              </div>
          </div>


        </div>
      )}

       {/* Actions */}
       <div className="flex justify-end space-x-4">
         <Button
           onClick={() => navigate('/users')}
           variant="ghost"
         >
           Back to Users
         </Button>
         <Button
           onClick={() => console.log('Edit user')}
           variant="primary"
         >
           Edit User
         </Button>
       </div>
      </div>
       {showStats && (
         <Card className="hidden lg:block lg:w-1/3 p-6">
           <ProviderStatsSection providerId={user?.id || ''} />
         </Card>
       )}
    </div>
  );
};

export default UserDetailPage;
