export const endpoints = {
  auth: {
    emailExists: '/api/auth/email-exists',
    signup: '/api/auth/signup',
    login: '/api/auth/login',
    google: '/api/auth/google',
    googleCallback: '/api/auth/google/callback',
    refresh: '/api/auth/refresh-token',
    logout: '/api/auth/logout',
    emailVerification: '/api/auth/email-verification',
    emailVerificationVerify: (userId: string) => `/api/auth/email-verification/verify/${userId}`,
    passwordResetRequest: '/api/auth/password-reset/request',
    passwordReset: '/api/auth/password-reset',
    verificationStatus: (userId: string) => `/api/auth/verification-status/${userId}`,
    unverifiedProfile: '/api/auth/unverified-profile',
  },
  chats: {
    sts: {
      createSts: '/api/chats/sts/create-sts',
      updateStsState: (leadId: string) => `/api/chats/sts/update-sts-state/${leadId}`,
      getStsByLead: (leadId: string) => `/api/chats/sts/get-sts-by-lead/${leadId}`,
      getStsById: (id: string) => `/api/chats/sts/get-sts-by-id/${id}`,
      getStsByChatRoom: (chatRoomId: string) => `/api/chats/sts/get-sts-by-chat-room/${chatRoomId}`,
      getStsState: (leadId: string) => `/api/chats/sts/get-sts-state/${leadId}`,
    },
  },
  serviceUser: {
    getServiceUserPublic: (id: string) => `/api/service-user/get-service-user-public/${id}`,
    createUser: '/api/service-user/create-user',
    emailSignup: '/api/service-user/email-signup',
    googleSignup: '/api/service-user/google-signup',
    me: '/api/service-user/me',
    updateUser: '/api/service-user/update-user',
  },
  serviceProvider: {
    createServiceProvider: '/api/service-provider/create-service-provider',
    getServiceProviderPublic: (id: string) => `/api/service-provider/get-service-provider-public/${id}`,
    getServiceProvider: '/api/service-provider/get-service-provider',
    updateServiceProvider: '/api/service-provider/update-service-provider',
  },
  serviceTags: {
    getAllTags: '/api/service-tags/get-all-tags',
    searchTags: '/api/service-tags/search-tags',
    getTagById: (id: string) => `/api/service-tags/get-tag-by-id/${id}`,
    createTag: '/api/service-tags/create-tag',
    updateTag: (id: string) => `/api/service-tags/update-tag/${id}`,
    deleteTag: (id: string) => `/api/service-tags/delete-tag/${id}`,
    getProviderTags: (id: string) => `/api/service-tags/get-provider-tags/${id}`,
  },
  users: {
    list: '/api/admin/get-users',
    deactivate: (id: string) => `/api/admin/deactivate-user/${id}`,
    activate: (id: string) => `/api/admin/activate-user/${id}`,
    getUserById: (id: string) => `/api/users/get-userbyid/${id}`,
    me: '/api/users/me',
  },
  leads: {
    createLead: '/api/leads/create-lead',
    getLeadByPurchases: (leadId: string) => `/api/leads/${leadId}/getLeadbyPurchases`,
    available: '/api/leads/available',
  },
  payments: {
    init: '/api/payments/init',
    verify: (reference: string) => `/api/payments/verify/${reference}`,
    webhook: '/api/payments/webhook',
  },
  providerPayments: {
    list: '/api/provider/payments',
  },
  admin: {
    promoteUserToAdmin: '/api/admin/promote-user-to-admin',
    getAllProviders: '/api/admin/get-all-providers',
    getAllServiceUsers: '/api/admin/get-all-service-users',
    createServiceTag: '/api/admin/create-service-tag',
    updateServiceTag: (tagId: string) => `/api/admin/update-service-tag/${tagId}`,
    deleteServiceTag: (tagId: string) => `/api/admin/delete-service-tag/${tagId}`,
    filterLeadsByTag: '/api/admin/filter-leads-by-tag',
    filterLeadsByStatus: '/api/admin/filter-leads-by-status',
    searchLead: '/api/admin/search-lead',
    getAllLeads: '/api/admin/get-all-leads',
    getLeadDetail: (leadId: string) => `/api/admin/get-lead-detail/${leadId}`,
    removeLead: (leadId: string, adminId: string) => `/api/admin/remove-lead/${leadId}/${adminId}`,
    deactivateUser: (userId: string) => `/api/admin/deactivate-user/${userId}`,
    getUsers: '/api/admin/get-users',
    getAuditLogs: '/api/admin/get-audit-logs',
    payments: '/api/admin/payments',
    webhookLogs: '/api/admin/webhook-logs',
    retryWebhook: (id: string) => `/api/admin/webhook-logs/${id}/retry`,
  },
  ratings: {
    createRating: '/api/ratings/createRating',
    getProviderRatings: (providerId: string) => `/api/ratings/get-provider-ratings/${providerId}`,
    getProviderScore: (providerId: string) => `/api/ratings/get-provider-score/${providerId}`,
  },
} as const;

export type Endpoints = typeof endpoints;

export const openEndpoints = [
  endpoints.auth.refresh,
  endpoints.auth.login,
]
export default endpoints; 
