import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useLeadDetail } from '@/hooks/useLeads';
import { PageHeader, LoadingLogo, StatusChip } from '@/components/ui/';
import { formatDate, getLeadDescriptionText, getLeadImages } from '@/lib/utils';
import { ArrowLeft, User, Calendar, Tag, ImageIcon, MapPin, DollarSign, Clock } from 'lucide-react';
import { ROUTES } from '@/constants';

export const LeadDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const { lead, isLoading, error } = useLeadDetail(id!);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <LoadingLogo />
      </div>
    );
  }

  if (error || !lead) {
    return (
      <div className="text-center py-12">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
          {error ? `Error: ${error.message}` : 'Lead not found'}
        </h2>
        <button
          onClick={() => navigate(ROUTES.LEADS)}
          className="mt-4 px-4 py-2 bg-primary text-white rounded hover:bg-primary-dark"
        >
          Back to Leads
        </button>
      </div>
    );
  }

  const descriptionText = getLeadDescriptionText(lead.description);
  const images = getLeadImages(lead.description);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <PageHeader
        title={`Lead Details`}
        description="Complete information about this service request"
      />

      {/* Back Button */}
      <button
        onClick={() => navigate(ROUTES.LEADS)}
        className="flex items-center space-x-2 px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded hover:bg-gray-50 dark:hover:bg-gray-700"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Leads</span>
      </button>

      {/* Lead Info Card */}
      <div className="card p-6">
        <div className="space-y-6">
          {/* Title and Status */}
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h2 className="text-2xl font-display font-bold text-text-heading-light dark:text-text-heading-dark mb-2">
                Lead #{lead.id.slice(-8)}
              </h2>
              <StatusChip status={lead.status} />
            </div>
          </div>

          {/* Description */}
          <div>
            <h3 className="text-lg font-medium text-text-heading-light dark:text-text-heading-dark mb-3">
              Description
            </h3>
            <p className="text-text-paragraph-light dark:text-text-paragraph-dark leading-relaxed">
              {descriptionText}
            </p>
          </div>

          {/* Attached Images */}
          {images.length > 0 && (
            <div>
              <h3 className="text-lg font-medium text-text-heading-light dark:text-text-heading-dark mb-3">
                Attached Images
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {images.map((imageUrl, index) => (
                  <div key={index} className="relative">
                    <img
                      src={imageUrl}
                      alt={`Lead image ${index + 1}`}
                      className="w-full h-32 object-cover rounded-lg cursor-pointer hover:opacity-80 transition-opacity"
                      onClick={() => window.open(imageUrl, '_blank')}
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-0 hover:bg-opacity-20 transition-all rounded-lg">
                      <ImageIcon className="h-6 w-6 text-white opacity-0 hover:opacity-100" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Basic Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-gray-200 dark:border-gray-700">
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <User className="h-5 w-5 text-gray-500 mt-0.5" />
                 <div>
                   <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Requester</p>
                   <p className="text-text-paragraph-light dark:text-text-paragraph-dark">
                     {lead.service_user?.full_name || 'Unknown'}
                   </p>
                   <p className="text-sm text-text-sub-light dark:text-text-sub-dark">
                     {lead.service_user?.email}
                   </p>
                 </div>
              </div>

               <div className="flex items-start space-x-3">
                 <MapPin className="h-5 w-5 text-gray-500 mt-0.5" />
                 <div>
                   <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Location</p>
                   <p className="text-text-paragraph-light dark:text-text-paragraph-dark">
                     {lead.location?.town || 'N/A'}
                   </p>
                   {lead.location?.latitude !== undefined && lead.location?.longitude !== undefined && (
                     <p className="text-sm text-text-sub-light dark:text-text-sub-dark">
                       {lead.location.latitude.toFixed(4)}, {lead.location.longitude.toFixed(4)}
                     </p>
                   )}
                 </div>
               </div>

               <div className="flex items-start space-x-3">
                 <Tag className="h-5 w-5 text-gray-500 mt-0.5" />
                 <div>
                   <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Service Tag</p>
                   <p className="text-text-paragraph-light dark:text-text-paragraph-dark">
                     {lead.service_tag?.name || 'N/A'}
                   </p>
                 </div>
               </div>

               {lead.lead_type && (
                 <div className="flex items-start space-x-3">
                   <Tag className="h-5 w-5 text-gray-500 mt-0.5" />
                   <div>
                     <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Lead Type</p>
                     <p className="text-text-paragraph-light dark:text-text-paragraph-dark">
                       {lead.lead_type}
                     </p>
                   </div>
                 </div>
               )}

               {lead.price && (
                 <div className="flex items-start space-x-3">
                   <DollarSign className="h-5 w-5 text-gray-500 mt-0.5" />
                   <div>
                     <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Price</p>
                     <p className="text-text-paragraph-light dark:text-text-paragraph-dark">
                       {lead.price}
                     </p>
                   </div>
                 </div>
               )}
            </div>

            <div className="space-y-4">
               <div className="flex items-start space-x-3">
                 <Calendar className="h-5 w-5 text-gray-500 mt-0.5" />
                 <div>
                   <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Created</p>
                   <p className="text-text-paragraph-light dark:text-text-paragraph-dark">
                     {formatDate(lead.created_at)}
                   </p>
                 </div>
               </div>

               <div className="flex items-start space-x-3">
                 <Clock className="h-5 w-5 text-gray-500 mt-0.5" />
                 <div>
                   <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Expires</p>
                   <p className="text-text-paragraph-light dark:text-text-paragraph-dark">
                     {formatDate(lead.expires_at)}
                   </p>
                 </div>
               </div>

               {lead.updated_at && (
                 <div className="flex items-start space-x-3">
                   <Clock className="h-5 w-5 text-gray-500 mt-0.5" />
                   <div>
                     <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Last Updated</p>
                     <p className="text-text-paragraph-light dark:text-text-paragraph-dark">
                       {formatDate(lead.updated_at)}
                     </p>
                   </div>
                 </div>
               )}

               {lead.awarded_provider_id && (
                 <div className="flex items-start space-x-3">
                   <User className="h-5 w-5 text-gray-500 mt-0.5" />
                   <div>
                     <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Awarded Provider</p>
                     <p className="text-text-paragraph-light dark:text-text-paragraph-dark">
                       {lead.awarded_provider?.full_name || 'N/A'}
                     </p>
                     {lead.awarded_provider?.email && (
                       <p className="text-sm text-text-sub-light dark:text-text-sub-dark">
                         {lead.awarded_provider.email}
                       </p>
                     )}
                   </div>
                 </div>
               )}

               {lead.awarded_at && (
                 <div className="flex items-start space-x-3">
                   <Calendar className="h-5 w-5 text-gray-500 mt-0.5" />
                   <div>
                     <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Awarded At</p>
                     <p className="text-text-paragraph-light dark:text-text-paragraph-dark">
                       {formatDate(lead.awarded_at)}
                     </p>
                   </div>
                 </div>
               )}

               {lead.closed_at && (
                 <div className="flex items-start space-x-3">
                   <Calendar className="h-5 w-5 text-gray-500 mt-0.5" />
                   <div>
                     <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Closed At</p>
                     <p className="text-text-paragraph-light dark:text-text-paragraph-dark">
                       {formatDate(lead.closed_at)}
                     </p>
                   </div>
                 </div>
               )}

               {lead.closure_note && (
                 <div className="flex items-start space-x-3">
                   <User className="h-5 w-5 text-gray-500 mt-0.5" />
                   <div>
                     <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Closure Note</p>
                     <p className="text-text-paragraph-light dark:text-text-paragraph-dark">
                       {lead.closure_note}
                     </p>
                   </div>
                 </div>
               )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LeadDetailPage;
