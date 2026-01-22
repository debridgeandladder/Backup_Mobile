import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Modal, Button, Input, CloudinaryUploadModal } from '@/components/ui';
import { CloudinaryUploadResponse } from '@/lib/cloudinary';
import { useCreateUser, useServiceTags } from '@/hooks' 
import { toast } from 'react-toastify';
import { ServiceTag } from '@/types';

const addUserSchema = z.object({
  userType: z.enum(['service_user', 'service_provider']),
  full_name: z.string().min(1, 'Full name is required'),
  email: z.email('Invalid email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  phone_number: z.string().min(1, 'Phone number is required'),
  profile_image_url: z.string().optional(),
  bio: z.string().optional(),
  service_tag: z.string().optional(),
});

type AddUserFormData = z.infer<typeof addUserSchema>;

interface AddUserModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const AddUserModal: React.FC<AddUserModalProps> = ({ isOpen, onClose }) => {
  const [showUploadModal, setShowUploadModal] = useState(false);
  const createUserMutation = useCreateUser();
  const { data: serviceTags } = useServiceTags();

  const form = useForm<AddUserFormData>({
    resolver: zodResolver(addUserSchema),
    defaultValues: {
      userType: 'service_user',
      full_name: '',
      email: '',
      password: '',
      phone_number: '',
      profile_image_url: '',
      bio: '',
      service_tag: '',
    },
  });

  const userType = form.watch('userType');

  const handleUploadSuccess = (result: CloudinaryUploadResponse) => {
    form.setValue('profile_image_url', result.secure_url);
    setShowUploadModal(false);
  };

  const handleSubmit = (data: AddUserFormData) => {
    const payload = {
      method: 'email',
      email: data.email,
      password: data.password,
      profile_image_url: data.profile_image_url || undefined,
      full_name: data.full_name,
      phone_number: data.phone_number,
      bio: userType === 'service_provider' ? data.bio : undefined,
    };

    createUserMutation.mutate(payload, {
      onSuccess: () => {
        toast.success('User created successfully');
        onClose();
        form.reset();
      },
      onError: (error) => {
        toast.error('Failed to create user');
        console.error(error);
      },
    });
  };

  return (
    <>
      <Modal
        isOpen={isOpen}
        onClose={onClose}
        title="Add New User"
        size="lg"
      >
        <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text-paragraph-light dark:text-text-paragraph-dark mb-1">
              User Type
            </label>
            <select
              {...form.register('userType')}
              className="form-input"
            >
              <option value="service_user">Service User</option>
              <option value="service_provider">Service Provider</option>
            </select>
          </div>

          <Input
            label="Full Name"
            error={form.formState.errors.full_name?.message}
            {...form.register('full_name')}
          />

          <Input
            label="Email"
            type="email"
            error={form.formState.errors.email?.message}
            {...form.register('email')}
          />

          <Input
            label="Password"
            type="password"
            error={form.formState.errors.password?.message}
            {...form.register('password')}
          />

          <Input
            label="Phone Number"
            error={form.formState.errors.phone_number?.message}
            {...form.register('phone_number')}
          />

          <div>
            <label className="block text-sm font-medium text-text-paragraph-light dark:text-text-paragraph-dark mb-1">
              Profile Image
            </label>
            <div className="flex items-center space-x-2">
              {form.watch('profile_image_url') ? (
                <img
                  src={form.watch('profile_image_url')}
                  alt="Profile preview"
                  className="w-16 h-16 rounded-full object-cover"
                />
              ) : (
                <div className="w-16 h-16 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
                  <span className="text-gray-500 text-sm">No image</span>
                </div>
              )}
              <Button type="button" onClick={() => setShowUploadModal(true)}>
                {form.watch('profile_image_url') ? 'Change' : 'Upload'}
              </Button>
            </div>
          </div>

          {userType === 'service_provider' && (
            <>
              <div>
                <label className="block text-sm font-medium text-text-paragraph-light dark:text-text-paragraph-dark mb-1">
                  Bio
                </label>
                <textarea
                  {...form.register('bio')}
                  className="form-input"
                  rows={3}
                  placeholder="Describe the service provider..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text-paragraph-light dark:text-text-paragraph-dark mb-1">
                  Service Tag
                </label>
                <select
                  {...form.register('service_tag')}
                  className="form-input"
                >
                  <option value="">Select a service tag</option>
                  {serviceTags?.map((tag: ServiceTag) => (
                    <option key={tag.id} value={tag.id}>
                      {tag.name}
                    </option>
                  ))}
                </select>
              </div>
            </>
          )}

          <div className="flex justify-end space-x-2 pt-4">
            <Button type="button" variant="secondary" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" isLoading={createUserMutation.isPending}>
              Create User
            </Button>
          </div>
        </form>
      </Modal>

      <CloudinaryUploadModal
        isOpen={showUploadModal}
        onClose={() => setShowUploadModal(false)}
        onUploadSuccess={handleUploadSuccess}
      />
    </>
  );
}


export default AddUserModal;
