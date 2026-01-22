import React, { useRef, useState } from 'react';
import { Cloudinary, CloudinaryUploadResponse } from '@/lib/cloudinary';
import { Button, Modal } from '@/components/ui/';

interface CloudinaryUploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUploadSuccess: (result: CloudinaryUploadResponse) => void;
}

const CloudinaryUploadModal: React.FC<CloudinaryUploadModalProps> = ({
  isOpen,
  onClose,
  onUploadSuccess,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      setUploading(true);
      setError(null);
      const result = await Cloudinary.upload(file, { tags: ['profile', 'admin-upload'] });
      onUploadSuccess(result);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={uploading ? undefined : onClose}
      title="Upload Image"
      size="sm"
    >
      <div className="space-y-4">
        {error && (
          <div className="p-3 bg-error/10 border border-error/20 rounded-lg">
            <p className="text-error text-sm">{error}</p>
          </div>
        )}

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileSelect}
          className="hidden"
        />

        <div className="text-center">
          <p className="text-text-sub-light dark:text-text-sub-dark mb-4">
            Select an image file to upload
          </p>
          <Button
            onClick={handleUploadClick}
            isLoading={uploading}
            disabled={uploading}
          >
            {uploading ? 'Uploading...' : 'Choose File'}
          </Button>
        </div>

        <div className="flex justify-end space-x-2">
          <Button variant="secondary" onClick={onClose} disabled={uploading}>
            Cancel
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default CloudinaryUploadModal;
