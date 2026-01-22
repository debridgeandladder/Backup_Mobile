import { Href } from "expo-router";

export const PAGES  //: Record<string, Href> 
  = {
    // Protected routes
    JOB_TRACKING_ID: '/(protected)/job-tracking/',
    PROVIDER_ID: '/(protected)/provider/',

    // SP routes
    SP_ACTIVITY: '/(protected)/sp/activity',
    SP_HOME: '/(protected)/sp/(tabs)/home',
    SP_NOTIFICATIONS: '/(protected)/sp/(tabs)/notifications',
    SP_BOUGHT_LEAD: '/(protected)/sp/bought-lead',
    SP_JOBS: '/(protected)/sp/jobs',
    SP_VIEW_LEAD: '/(protected)/sp/view-lead',

    // SU routes
    SU_ACTIVITY: '/(protected)/su/(tabs)/activity',
    SU_HOME: '/(protected)/su/(tabs)/home',
    SU_PROFILE: '/(protected)/su/(tabs)/profile',
    SU_SEARCH: '/(protected)/su/(tabs)/search',
    SU_CHAT_ID: '/(protected)/su/chat/',
    SU_PROFILE_EDIT: '/(protected)/su/profile/edit',
    SU_SEARCH_ID: '/(protected)/su/search/',
    SU_CREATE_REQUEST: '/(protected)/su/create-request',
    SU_JOB_IN_PROGRESS: '/(protected)/su/job-in-progress',
    SU_NOTIFICATIONS: '/(protected)/su/notifications',
    SU_REQUEST_SUCCESS: '/(protected)/su/request-success',
    SU_SUPPORT: '/(protected)/su/support',

    // General protected
    ACCOUNT: '/account',
    ALLACTIONS: '/(protected)/allactions',
    CHAT: '/(protected)/chat',
    HOME: '/(protected)/home',
    PROVIDER_SETUP: '/provider-setup',
    SETTINGS: '/settings',
    SUPPORT: '/support',
    DASHBOARD: '/dashboard',

    //SETTINGS
    CHANGE_USERNAME: '/change-username',
    CHANGE_PHONE_NUMBER: '/change-phone-number',
    CHANGE_PASSWORD: '/change-password',
    DELETE_ACCOUNT: '/delete-account',
    EDIT_PROVIDER_DETAILS: '/edit-provider-details',

    // Auth routes
    AUTH_INDEX: '/auth',
    AUTH_PASSWORD_CHANGED: '/auth/password-changed',
    AUTH_ROLE_SELECT: '/auth/role-select',

    // Auth (form) routes
    AUTH_FORGOT_PASSWORD: '/auth/(form)/forgot-password',
    AUTH_RESET_PASSWORD_OTP: '/auth/(form)/reset-password-otp',
    AUTH_RESET_PASSWORD: '/auth/(form)/reset-password',

    // Auth (form) (create) routes
    AUTH_CREATE_PASSWORD: '/auth/(form)/(create)/create-password',
    AUTH_EMAIL_VERIFICATION: '/auth/(form)/(create)/email-verification',
    AUTH_PHONE_VERIFICATION: '/auth/(form)/(create)/phone-verification',
    AUTH_PROFILE: '/auth/(form)/(create)/profile',
    AUTH_REGISTRATION_COMPLETE: '/auth/(form)/(create)/registration-complete',
    AUTH_RESET_CREATE_NEW_PASSWORD: '/auth/(form)/(create)/reset-create-new-password',

    // Auth (form) (create) sp routes
    AUTH_SP_KYC_DETAILS: '/auth/(form)/(create)/sp/kyc-details',
    AUTH_SP_KYC_DOCUMENT_UPLOAD: '/auth/(form)/(create)/sp/kyc-document-upload',
    AUTH_SP_KYC_VERIFICATION: '/auth/(form)/(create)/sp/kyc-verification',
    AUTH_SP_LIVE_IMAGE: '/auth/(form)/(create)/sp/live-image',
    AUTH_SP_SERVICE_BIO: '/auth/(form)/(create)/sp/service-bio',
    AUTH_SP_SERVICE_DETAILS: '/auth/(form)/(create)/sp/service-details',

    // Auth (initial) routes
    AUTH_INITIAL_AUTH: '/auth/(initial)/auth',
    AUTH_INITIAL_LOGIN: '/auth/(initial)/login',
    AUTH_INITIAL_SIGNUP: '/auth/(initial)/signup',

    // Root routes
    ANIMATION: '/animation',
    INDEX: '/',
    WIP: '/wip',
  } as const;

