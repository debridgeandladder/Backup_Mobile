// Centralized API endpoints for backend calls

export const ENDPOINTS = {
  // Auth
  //
  emailExists: `/auth/email-exists`,
  login: `/auth/login`,
  register: `/auth/signup`,
  unverifiedProfile: `/auth/unverified-profile`,
  refresh: `/auth/refresh-token`,
  logout: `/auth/logout`,
  resetPasswordRequest: `/auth/password-reset/request`,
  resetPassword: `/auth/password-reset`,
  verifyEmail: (userId: string) => `/auth/email-verification/verify/${userId}`,
  resendEmailOtp: `/auth/email-verification`,
  sendPhoneOtp: `/auth/phone/send-otp`,
  verifyPhoneOtp: `/auth/phone/verify-otp`,
  googleAuth: `/auth/google`,
  googleCallback: (code?: string, role?: string) => {
    let url = `/auth/google/callback`;
    const params = [];
    if (code) params.push(`code=${encodeURIComponent(code)}`);
    if (role) params.push(`role=${encodeURIComponent(role)}`);
    if (params.length > 0) url += `?${params.join("&")}`;
    return url;
  },
  verificationStatus: (userId: string) => `/auth/verification-status/${userId}`,

  //PROFILE -----
  // Service User
  createServiceUser: `/service-user/create-user`,
  emailSignupServiceUser: `/service-user/email-signup`,
  googleSignupServiceUser: `/service-user/google-signup`,
  getMeServiceUser: `/service-user/me`,
  updateServiceUser: `/service-user/update-user`,
  getServiceUserPublic: (id: string) => `/service-user/get-service-user-public/${id}`,

  // Service Providers
  createServiceProvider: `/service-provider/create-service-provider`,
  getServiceProviderPublic: (id: string) => `/service-provider/get-service-provider-public/${id}`,
  getMeServiceProvider: `/service-provider/get-service-provider`,
  updateServiceProvider: `/service-provider/update-service-provider`,
  updateProviderLocation: (providerId: string) => `/providers/${providerId}/location`,
  // Profile -----


  // Leads
  createLead: `/leads/create-lead`,
  getAvailableLeads: `/leads/available`,
  getMyLeads: `/leads/my-leads`,
  getPurchasedLeads: `/leads/purchased`,

  purchaseLead: (leadId: string) => `/leads/${leadId}/purchase`,
  getLeadDetails: (leadId: string) => `/leads/${leadId}`,
  searchNearbyLeads: `/leads/nearby/search`,
  awardLead: `/leads/award`,
  closeLead: (leadId: string) => `/leads/${leadId}/close`,
  optOutLead: (leadId: string) => `/leads/${leadId}/opt-out`,
   reserveLead: (leadId: string) => `/leads/${leadId}/reserve`,
   cancelReservation: (leadId: string) => `/leads/${leadId}/cancel-reservation`,
   getLeadByPurchases: (leadId: string) => `/leads/${leadId}/getLeadbyPurchases`,
  createChatRoomAfterPurchase: `/leads/createChatRoomAfterPurchase`,
  getActiveUserLeads: `/leads/get-active-user-leads`,
  getActiveProviderLeads: `/leads/get-active-provider-leads`,
  getOldLeads: `/leads/old-leads`,
  getAwardedOngoingLeads: `/leads/awarded-ongoing`,

  // Payments
  getProviderPayments: `/provider/payments`,
  initPayment: `/payments/init`,
  verifyPayment: (reference: string) => `/payments/verify/${reference}`,
  paystackWebhook: `/payments/webhook`,

  // Service Tags
  getAllServiceTags: `/service-tags/get-all-tags`,
  searchTags: `/service-tags/search-tags`,
  getTagById: (id: string) => `/service-tags/get-tag-by-id/${id}`,

  // Provider Service Tags
  getProviderTags: (id: string) => `/service-tags/get-provider-tags/${id}`, // GET: Get my provider tags
  setProviderTags: `/provider-service-tags/provider/tags`, // PUT: Set provider tags
  addProviderTags: `/provider-service-tags/provider/tags/add`, // POST: Add provider tags
  removeProviderTags: `/provider-service-tags/provider/tags/remove`, // POST: Remove provider tags

  createChatRoom: `/chats/createChatRoom`,
  findChatByLead: (leadId: string) => `/chats/find-by-lead?lead_id=${leadId}`,
  getChatByLead: `/chats/get-rooms-by-lead`,
  fetchChatMessages: (leadId: string, providerId: string) => `/chats/${leadId}/providerId/${providerId}/fetch-messages`,
  sendChatMessage: (leadId: string, providerId: string) => `/chats/${leadId}/providerId/${providerId}/send-message`,
    chatRoom: (leadId: string) => `/chats/room?lead_id=${leadId}`,

    // STS (Service Transaction State)
    createSTS: `/chats/sts/create-sts`,
    updateSTSState: (leadId: string) => `/chats/sts/update-sts-state/${leadId}`,
    getSTSByLead: (leadId: string) => `/chats/sts/get-sts-by-lead/${leadId}`,
    getSTSById: (id: string) => `/chats/sts/get-sts-by-id/${id}`,
    getSTSByChatRoom: (chatRoomId: string) => `/chats/sts/get-sts-by-chat-room/${chatRoomId}`,
    getSTSState: (leadId: string) => `/chats/sts/get-sts-state/${leadId}`,

    // Ratings
   createRating: `/ratings/createRating`,
   getProviderRatings: (providerId: string) => `/ratings/get-provider-ratings/${providerId}`,
    getProviderScore: (providerId: string) => `/ratings/get-provider-score/${providerId}`,
};
