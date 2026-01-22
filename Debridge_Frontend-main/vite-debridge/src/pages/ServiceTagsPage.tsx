import React, { useState } from 'react';
import { Plus, Edit, Trash2 } from 'lucide-react';
import { Button, Input, Modal, CloudinaryUploadModal } from '@/components/ui';
import { useServiceTags, useCreateServiceTag, useUpdateServiceTag, useDeleteServiceTag } from '@/hooks/useServiceTags';
import { ServiceTag } from '@/types';
import { useForm } from 'react-hook-form';

export const ServiceTagsPage: React.FC = () => {
  const [showTagModal, setShowTagModal] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [editingTag, setEditingTag] = useState<ServiceTag | null>(null);
  const [imageUrl, setImageUrl] = useState<string>('');

  const { data: tags, isPending, error } = useServiceTags();

  const createTagMutation = useCreateServiceTag();
  const updateTagMutation = useUpdateServiceTag();
  const deleteTagMutation = useDeleteServiceTag();

  // RHF setup
  const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm<Pick<ServiceTag, 'name'>>({
    defaultValues: { name: '' },
  });

  const handleAddTag = () => {
    setEditingTag(null);
    reset({ name: '' });
    setImageUrl('');
    setShowTagModal(true);
  };

  const handleEditTag = (tag: ServiceTag) => {
    setEditingTag(tag);
    setValue('name', tag.name);
    setImageUrl(tag.description || '');
    setShowTagModal(true);
  };

  const handleDeleteTag = (tagId: string) => {
    if (window.confirm('Are you sure you want to delete this tag?')) {
      deleteTagMutation.mutate(tagId);
    }
  };

  const onSubmit = (values: Pick<ServiceTag, 'name'>) => {
    const data = { name: values.name, description: imageUrl };
    if (editingTag) {
      updateTagMutation.mutate({ id: editingTag.id, ...data }, {
        onSuccess: () => {
          setShowTagModal(false);
          reset();
          setEditingTag(null);
        },
      });
    } else {
      createTagMutation.mutate(data, {
        onSuccess: () => {
          setShowTagModal(false);
          reset();
          setEditingTag(null);
        },
      });
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-display font-bold text-text-heading-light dark:text-text-heading-dark">
            Service Tags
          </h1>
          <p className="text-text-sub-light dark:text-text-sub-dark mt-2">
            Manage service categories and tags for lead classification
          </p>
        </div>
        <Button onClick={handleAddTag}>
          <Plus className="h-4 w-4 mr-2" />
          Add Tag
        </Button>
      </div>

      {/* Loading/Error */}
      {isPending && <div>Loading...</div>}
      {error && <div className="text-error">Failed to load tags.</div>}

      {/* Tags Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tags && tags.length > 0 ? tags.map((tag: ServiceTag) => (
          <div key={tag.id} className="card p-4">
            <div className="relative">
              {tag.description ? (
                <img src={tag.description} alt={tag.name} className="w-full h-48 object-cover rounded" />
              ) : (
                <div className="w-full h-48 bg-gray-200 dark:bg-gray-700 rounded flex items-center justify-center">
                  <span className="text-gray-500">No Image</span>
                </div>
              )}
              <div className="absolute top-2 right-2 flex space-x-2">
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => handleEditTag(tag)}
                  className="bg-white/80 hover:bg-white/90"
                >
                  <Edit className="h-4 w-4" />
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => handleDeleteTag(tag.id)}
                  className="text-error hover:text-red-600 bg-white/80 hover:bg-white/90"
                  disabled={deleteTagMutation.isPending}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
            <div className="mt-2">
              <h3 className="font-medium text-text-paragraph-light dark:text-text-paragraph-dark text-center">
                {tag.name}
              </h3>
            </div>
          </div>
        )) : !isPending && <div>No tags found.</div>}
      </div>

      {/* Add/Edit Tag Modal */}
      <Modal
        isOpen={showTagModal}
        onClose={() => setShowTagModal(false)}
        title={editingTag ? 'Edit Tag' : 'Add New Tag'}
        size="sm"
      >
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input
            label="Tag Name"
            {...register('name', { required: 'Tag name is required' })}
            error={errors.name?.message}
            placeholder="Enter tag name..."
          />
          <div>
            <label className="block text-sm font-medium text-text-paragraph-light dark:text-text-paragraph-dark mb-2">
              Image
            </label>
            {imageUrl ? (
              <div className="mb-2">
                <img src={imageUrl} alt="Tag image" className="w-full h-32 object-cover rounded" />
              </div>
            ) : (
              <p className="text-sm text-text-sub-light dark:text-text-sub-dark mb-2">No image uploaded</p>
            )}
            <Button type="button" variant="secondary" onClick={() => setShowUploadModal(true)}>
              {imageUrl ? 'Change Image' : 'Upload Image'}
            </Button>
          </div>
          <div className="flex justify-end space-x-2 pt-4">
            <Button variant="secondary" type="button" onClick={() => setShowTagModal(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={createTagMutation.isPending || updateTagMutation.isPending}>
              {editingTag ? 'Update' : 'Add'} Tag
            </Button>
          </div>
        </form>
      </Modal>

      <CloudinaryUploadModal
        isOpen={showUploadModal}
        onClose={() => setShowUploadModal(false)}
        onUploadSuccess={(result) => {
          setImageUrl(result.secure_url);
          setShowUploadModal(false);
        }}
      />
    </div>
  );
};

export default ServiceTagsPage;
