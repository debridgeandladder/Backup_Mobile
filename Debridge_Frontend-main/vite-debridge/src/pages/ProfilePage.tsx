import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { User, Lock, Camera } from 'lucide-react';
import { useAuthStore } from '@/store';
import { authService } from '@/services';
import { Button, Input } from '@/components/ui';
import { toast } from 'react-toastify';

const profileSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
});

const passwordSchema = z.object({
  currentPassword: z.string().min(1, 'Current password is required'),
  newPassword: z.string().min(6, 'Password must be at least 6 characters'),
  confirmPassword: z.string().min(1, 'Please confirm your password'),
}).refine((data) => data.newPassword === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

type ProfileFormData = z.infer<typeof profileSchema>;
type PasswordFormData = z.infer<typeof passwordSchema>;

export const ProfilePage: React.FC = () => {
  const { user, updateUser } = useAuthStore();
  const [isUpdatingProfile, setIsUpdatingProfile] = useState(false);
  const [isChangingPassword, setIsChangingPassword] = useState(false);

  const profileForm = useForm<ProfileFormData>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: user?.name || '',
      email: user?.email || '',
    },
  });

  const passwordForm = useForm<PasswordFormData>({
    resolver: zodResolver(passwordSchema),
  });

  const handleUpdateProfile = async (data: ProfileFormData) => {
    try {
      setIsUpdatingProfile(true);
      const updatedUser = await authService.updateProfile(data);
      updateUser(updatedUser);
      toast.success('Profile updated successfully');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to update profile');
    } finally {
      setIsUpdatingProfile(false);
    }
  };

  const handleChangePassword = async (data: PasswordFormData) => {
    try {
      setIsChangingPassword(true);
      await authService.changePassword(data.currentPassword, data.newPassword);
      passwordForm.reset();
      toast.success('Password changed successfully');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to change password');
    } finally {
      setIsChangingPassword(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-display font-bold text-text-heading-light dark:text-text-heading-dark">
          Profile Settings
        </h1>
        <p className="text-text-sub-light dark:text-text-sub-dark mt-2">
          Manage your account settings and preferences
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Profile Information */}
        <div className="card p-6">
          <div className="flex items-center space-x-2 mb-6">
            <User className="h-5 w-5 text-primary" />
            <h2 className="text-xl font-display font-semibold text-text-heading-light dark:text-text-heading-dark">
              Profile Information
            </h2>
          </div>

          {/* Avatar Section */}
          <div className="flex items-center space-x-4 mb-6">
            {user?.avatar ? (
              <img
                src={user.avatar}
                alt={user.name}
                className="h-20 w-20 rounded-full object-cover"
              />
            ) : (
              <div className="h-20 w-20 rounded-full bg-primary flex items-center justify-center">
                <User className="h-8 w-8 text-white" />
              </div>
            )}
            <Button variant="secondary" size="sm">
              <Camera className="h-4 w-4 mr-2" />
              Change Avatar
            </Button>
          </div>

          <form onSubmit={profileForm.handleSubmit(handleUpdateProfile)} className="space-y-4">
            <Input
              label="Full Name"
              error={profileForm.formState.errors.name?.message}
              {...profileForm.register('name')}
            />
            
            <Input
              label="Email Address"
              type="email"
              error={profileForm.formState.errors.email?.message}
              {...profileForm.register('email')}
            />

            <div className="flex justify-end">
              <Button type="submit" isLoading={isUpdatingProfile}>
                Update Profile
              </Button>
            </div>
          </form>
        </div>

        {/* Change Password */}
        <div className="card p-6">
          <div className="flex items-center space-x-2 mb-6">
            <Lock className="h-5 w-5 text-primary" />
            <h2 className="text-xl font-display font-semibold text-text-heading-light dark:text-text-heading-dark">
              Change Password
            </h2>
          </div>

          <form onSubmit={passwordForm.handleSubmit(handleChangePassword)} className="space-y-4">
            <Input
              label="Current Password"
              type="password"
              error={passwordForm.formState.errors.currentPassword?.message}
              {...passwordForm.register('currentPassword')}
            />
            
            <Input
              label="New Password"
              type="password"
              error={passwordForm.formState.errors.newPassword?.message}
              {...passwordForm.register('newPassword')}
            />

            <Input
              label="Confirm New Password"
              type="password"
              error={passwordForm.formState.errors.confirmPassword?.message}
              {...passwordForm.register('confirmPassword')}
            />

            <div className="flex justify-end">
              <Button type="submit" isLoading={isChangingPassword}>
                Change Password
              </Button>
            </div>
          </form>
        </div>
      </div>

      {/* Account Information */}
      <div className="card p-6">
        <h2 className="text-xl font-display font-semibold text-text-heading-light dark:text-text-heading-dark mb-4">
          Account Information
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <h4 className="font-medium text-text-paragraph-light dark:text-text-paragraph-dark">
              Role
            </h4>
            <p className="text-text-sub-light dark:text-text-sub-dark capitalize">
              {user?.role}
            </p>
          </div>
          <div>
            <h4 className="font-medium text-text-paragraph-light dark:text-text-paragraph-dark">
              User ID
            </h4>
            <p className="text-text-sub-light dark:text-text-sub-dark font-mono">
              {user?.id}
            </p>
          </div>
          <div>
            <h4 className="font-medium text-text-paragraph-light dark:text-text-paragraph-dark">
              Status
            </h4>
            <span className="status-chip status-success">Active</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
