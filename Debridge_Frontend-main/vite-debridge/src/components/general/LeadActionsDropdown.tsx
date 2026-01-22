import React, { useState } from 'react';
import { Eye, Trash2, MoreVertical } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Popover from '@/components/ui/Popover';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import { useDeleteLead } from '@/hooks/useLeads';
import { ROUTES } from '@/constants';
import DeleteConfirmationModal from './DeleteConfirmationModal';

interface LeadActionsDropdownProps {
  leadId: string;
  title: string;
  loading?: boolean;
}

const LeadActionsDropdown: React.FC<LeadActionsDropdownProps> = ({
  leadId,
  title,
  loading = false,
}) => {
  const navigate = useNavigate();
  const deleteLeadMutation = useDeleteLead();
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const handleView = () => {
    navigate(ROUTES.LEAD_DETAIL(leadId));
  };

  const handleDelete = () => {
    setShowDeleteModal(true);
  };

  const confirmDelete = () => {
    deleteLeadMutation.mutate(leadId);
    setShowDeleteModal(false);
  };

  if (loading || deleteLeadMutation.isPending) {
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
            View Details
          </button>

          <button
            onClick={handleDelete}
            className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
          >
            <Trash2 className="h-4 w-4 mr-3 text-current" />
            Delete Lead
          </button>
        </div>
      </Popover>

      <DeleteConfirmationModal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={confirmDelete}
        itemName={title}
      />
    </>
  );
};

export default LeadActionsDropdown;