import { Button } from '@/components/ui';
import { User } from '@/types';

interface UserManagementActionsProps {
  user: User;
  onEdit: (user: User) => void;
  onDelete: (user: User) => void;
  onToggleStatus: (user: User) => void;
}

export function UserManagementActions({
  user,
  onEdit,
  onDelete,
  onToggleStatus
}: UserManagementActionsProps) {
  return (
    <div className="flex gap-2">
      <Button variant="secondary" size="sm" onClick={() => onEdit(user)}>
        Edit
      </Button>
      <Button
        variant={user.is_active ? 'danger' : 'primary'}
        size="sm"
        onClick={() => onToggleStatus(user)}
      >
        {user.is_active ? 'Deactivate' : 'Activate'}
      </Button>
      <Button variant="danger" size="sm" onClick={() => onDelete(user)}>
        Delete
      </Button>
    </div>
  );
}