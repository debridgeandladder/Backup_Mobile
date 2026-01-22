import { Card } from '@/components/ui';
import { AuditLog } from '@/types';
import { useUserDetails } from '@/hooks/useUserDetails';
import { formatDate, generateActivityDescription } from '@/lib/utils';
import { LoadingSpinner } from '@/components/ui';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '@/constants';
import { RoleBadge } from '@/components/ui';

interface ActiveLogDetailsProps {
  log: AuditLog;
}

export function ActiveLogDetails({ log }: ActiveLogDetailsProps) {
  const navigate = useNavigate();

  // Fetch target user if target_entity is 'users' and target_id exists
  const shouldFetchUser = log.target_entity === 'users' && log.target_id;
  const { data: targetUser, isLoading: isLoadingUser } = useUserDetails(
    shouldFetchUser ? log.target_id! : ''
  );

  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold text-text-heading-dark mb-4">
        Log Details
      </h3>

      {/* Action and Timestamp */}
      <div className="space-y-3 mb-6">
        <div>
          <label className="text-xs text-text-paragraph-light uppercase tracking-wide">
            Action
          </label>
          <p className="text-sm font-medium text-text-heading-dark">
            {log.action}
          </p>
        </div>
        <div>
          <label className="text-xs text-text-paragraph-light uppercase tracking-wide">
            Description
          </label>
          <p className="text-sm text-text-heading-dark">
            {generateActivityDescription(log)}
          </p>
        </div>
        <div>
          <label className="text-xs text-text-paragraph-light uppercase tracking-wide">
            Date & Time
          </label>
          <p className="text-sm text-text-heading-dark">
            {formatDate(log.created_at)}
          </p>
        </div>
      </div>

      {/* Actor Information */}
      <div className="space-y-3 mb-6 pb-6 border-b border-border-light">
        <h4 className="text-sm font-semibold text-text-heading-dark">
          Actor Information
        </h4>
        <div className="grid grid-cols-1 gap-4">
          <div>
            <label className="text-xs text-text-paragraph-light uppercase tracking-wide">
              Actor ID
            </label>
            <p className="text-sm text-text-heading-dark font-mono text-xs">
              {log.actor_id || 'N/A'}
            </p>
          </div>
          <div>
            <label className="text-xs text-text-paragraph-light uppercase tracking-wide">
              Role
            </label>
            <div className="mt-1">
              <RoleBadge role={log.actor_role as string} />
            </div>
          </div>
        </div>
        {log.ip_address && (
          <div>
            <label className="text-xs text-text-paragraph-light uppercase tracking-wide">
              IP Address
            </label>
            <p className="text-sm text-text-heading-dark">{log.ip_address}</p>
          </div>
        )}
        {log.country_code && (
          <div>
            <label className="text-xs text-text-paragraph-light uppercase tracking-wide">
              Country
            </label>
            <p className="text-sm text-text-heading-dark">{log.country_code}</p>
          </div>
        )}
      </div>

      {/* Target Information */}
      <div className="space-y-3">
        <h4 className="text-sm font-semibold text-text-heading-dark">
          Target Information
        </h4>
        <div>
          <label className="text-xs text-text-paragraph-light uppercase tracking-wide">
            Entity Type
          </label>
          <p className="text-sm text-text-heading-dark">{log.target_entity}</p>
        </div>
        {log.target_id ? (
          <div>
            <label className="text-xs text-text-paragraph-light uppercase tracking-wide">
              Target ID
            </label>
            <p className="text-sm text-text-heading-dark font-mono text-xs">
              {log.target_id}
            </p>
          </div>
        ) : (
          <div>
            <label className="text-xs text-text-paragraph-light uppercase tracking-wide">
              Target ID
            </label>
            <p className="text-sm text-text-paragraph-dark italic">No specific target</p>
          </div>
        )}

        {/* Target User Details (if applicable) */}
        {shouldFetchUser && (
          <div className="mt-4 pt-4 border-t border-border-light">
            {isLoadingUser ? (
              <LoadingSpinner size="sm" />
            ) : targetUser ? (
              <div className="space-y-2">
                <h5 className="text-sm font-medium text-text-heading-dark">
                  Target User
                </h5>
                <div className="flex items-center gap-3">
                  <div className="flex-1">
                    <p className="text-sm font-medium text-text-heading-dark">
                      {targetUser.full_name}
                    </p>
                    <p className="text-xs text-text-paragraph-light">
                      {targetUser.email}
                    </p>
                  </div>
                  <button
                    onClick={() => navigate(ROUTES.USER_DETAIL(targetUser.id))}
                    className="text-primary hover:text-primary-hover text-sm font-medium"
                  >
                    View Profile
                  </button>
                </div>
                <div className="flex gap-2 mt-2">
                  <RoleBadge role={targetUser.role as string} />
                  <span className="text-xs text-text-paragraph-light">
                    {targetUser.is_active ? 'Active' : 'Inactive'}
                  </span>
                </div>
              </div>
            ) : (
              <p className="text-sm text-text-paragraph-dark italic">
                Target user not found
              </p>
            )}
          </div>
        )}
      </div>

      {/* Metadata (if exists) */}
      {log.metadata && (
        <div className="mt-6 pt-6 border-t border-border-light">
          <h4 className="text-sm font-semibold text-text-heading-dark mb-3">
            Additional Details
          </h4>
          <pre className="text-xs bg-background-alt p-3 rounded overflow-auto max-h-48 text-text-paragraph-light">
            {JSON.stringify(log.metadata, null, 2)}
          </pre>
        </div>
      )}
    </Card>
  );
}