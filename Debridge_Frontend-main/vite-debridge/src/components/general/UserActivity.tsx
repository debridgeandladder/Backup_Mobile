import { useAuditLogs } from '@/hooks/useAuditLogs';
import { Card } from '@/components/ui';
import { generateActivityDescription } from '@/lib/utils';
import { AuditLog } from '@/types';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '@/constants';
import { LoadingSpinner } from '@/components/ui';
import { formatDate } from '@/lib/utils';

interface UserActivityProps {
  userId: string;
}

export function UserActivity({ userId }: UserActivityProps) {
  const navigate = useNavigate();
  const { data, isLoading } = useAuditLogs({
    userId,
    page: 1,
    limit: 4, // Only show last 4
  });

  if (isLoading) {
    return (
      <Card className="p-6">
        <LoadingSpinner />
      </Card>
    );
  }

  const recentLogs = data?.logs.slice(0, 4) || [];

  if (recentLogs.length === 0) {
    return (
      <Card className="p-6">
        <p className="text-text-paragraph-light text-center">
          No recent activity found
        </p>
      </Card>
    );
  }

  return (
    <Card className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-text-heading-dark">
          Recent Activity
        </h3>
        <button
          onClick={() => navigate(ROUTES.USER_AUDIT_LOGS(userId))}
          className="text-primary hover:text-primary-hover text-sm font-medium"
        >
          View more logs
        </button>
      </div>

      <div className="space-y-3">
        {recentLogs.map((log: AuditLog) => (
          <div
            key={log.id}
            className="flex items-start justify-between py-2 border-b border-border-light last:border-0"
          >
            <div className="flex-1">
              <p className="text-sm font-medium text-text-heading-dark">
                {generateActivityDescription(log)}
              </p>
              <p className="text-xs text-text-paragraph-light mt-1">
                {log.actor_role} • {log.ip_address || 'Unknown IP'}
              </p>
            </div>
            <span className="text-xs text-text-paragraph-light whitespace-nowrap ml-4">
              {formatDate(log.created_at)}
            </span>
          </div>
        ))}
      </div>
    </Card>
  );
}