import { ENDPOINTS } from '@/consts/endpoints';
import api from '@/libs/axios';
import { log } from '@/libs/logger';
import { extractAxiosError } from '@/utils/extractAxiosError';
import { sanitizePhoneNumber } from '@/utils/phone-utils';
import { SignupResponse } from '../types/api-responses';
import { UserRole } from '../types/user';
import { TokenManager } from './token-manager';
import { UserRoleStorage } from './user-role-storage';




// Type for the public service user response
type PublicServiceUserResponse = {
	status: "success";
	data: {
		id: string;
		role: "service_user";
		full_name: string;
		email: string;
		phone_number: string;
		profile_image_url: string | null;
		is_active: boolean;
		phoneverified: boolean;
		emailverified: boolean;
		lastloginat: string | null;
		googleid: string | null;
		facebookid: string | null;
		created_at: string;
		updated_at: string;
	};
};


export const ProfileService = {
	// Get unverified profile using tempToken
	getUnverifiedProfile: async () => {
		log('getUnverifiedProfile:START');
		try {
			const tempToken = await TokenManager.getTempToken();
			if (!tempToken) {
				log('getUnverifiedProfile:NO_TEMP_TOKEN');
				throw new Error('No temp token available');
			}

			log('getUnverifiedProfile:POST', { endpoint: ENDPOINTS.unverifiedProfile, tempToken });
			const response: { data: SignupResponse } = await api.post(ENDPOINTS.unverifiedProfile, { tempToken });

			if (response.data && response.data.data) {
				log('getUnverifiedProfile:SUCCESS', response.data.data);
				return response.data.data;
			}

			log('getUnverifiedProfile:FAIL');
			throw new Error('Failed to get unverified profile');
		} catch (error) {
			const errMsg = extractAxiosError(error);
			log('getUnverifiedProfile:ERROR', errMsg);
			throw new Error(errMsg || 'Failed to get unverified profile');
		}
	},

	// Verify email with userId and OTP
	verifyEmail: async (userId: string, otp: string) => {
		log('verifyEmail:START', { userId, otp });
		try {
			log('verifyEmail:POST', { endpoint: ENDPOINTS.verifyEmail(userId), otp });
			const response = await api.post(ENDPOINTS.verifyEmail(userId), { otp });
			log('verifyEmail:RESPONSE', response);

			if (response.data && response.data.status === 'success') {
				log('verifyEmail:SUCCESS', response.data);
				return response.data;
			}

			log('verifyEmail:FAIL', response.data);
			throw new Error('Email verification failed');
		} catch (error) {
			const errMsg = extractAxiosError(error);
			log('verifyEmail:ERROR', errMsg);
			throw new Error(errMsg || 'Email verification failed');
		}
	},

	// Resend email verification OTP
	resendEmailVerification: async (userId: string) => {
		log('resendEmailVerification:START', { userId });
		try {
			log('resendEmailVerification:POST', { endpoint: ENDPOINTS.resendEmailOtp, userId });
			const response = await api.post(ENDPOINTS.resendEmailOtp, { userId });
			log('resendEmailVerification:RESPONSE', response);

			if (response.data && response.data.status === 'success') {
				log('resendEmailVerification:SUCCESS', response.data);
				return response.data;
			}

			log('resendEmailVerification:FAIL', response.data);
			throw new Error('Failed to resend email verification OTP');
		} catch (error) {
			const errMsg = extractAxiosError(error);
			log('resendEmailVerification:ERROR', errMsg);
			throw new Error(errMsg || 'Failed to resend email verification OTP');
		}
	},

	// Send phone verification OTP
	sendPhoneOtp: async (phone_number: string) => {
		const sanitizedPhone = sanitizePhoneNumber(phone_number);
		log('sendPhoneOtp:START', { phone_number: sanitizedPhone });
		try {
			log('sendPhoneOtp:POST', { endpoint: ENDPOINTS.sendPhoneOtp, phone_number: sanitizedPhone });
			const response = await api.post(ENDPOINTS.sendPhoneOtp, { phone_number: sanitizedPhone });
			log('sendPhoneOtp:RESPONSE', response);

			if (response.data && response.data.status === 'success') {
				log('sendPhoneOtp:SUCCESS', response.data);
				return response.data;
			}

			log('sendPhoneOtp:FAIL', response.data);
			throw new Error('Failed to send phone verification OTP');
		} catch (error) {
			const errMsg = extractAxiosError(error);
			log('sendPhoneOtp:ERROR', errMsg);
			throw new Error(errMsg || 'Failed to send phone verification OTP');
		}
	},

	// Verify phone with OTP
	verifyPhoneOtp: async (phone_number: string, otp: string) => {
		const sanitizedPhone = sanitizePhoneNumber(phone_number);
		log('verifyPhoneOtp:START', { phone_number: sanitizedPhone, otp });
		try {
			log('verifyPhoneOtp:POST', { endpoint: ENDPOINTS.verifyPhoneOtp, phone_number: sanitizedPhone, otp });
			const response = await api.post(ENDPOINTS.verifyPhoneOtp, { phone_number: sanitizedPhone, otp });
			log('verifyPhoneOtp:RESPONSE', response);

			if (response.data && response.data.status === 'success') {
				log('verifyPhoneOtp:SUCCESS', response.data);
				return response.data;
			}

			log('verifyPhoneOtp:FAIL', response.data);
			throw new Error(response.data?.message || 'Failed to verify phone number');
		} catch (error) {
			const errMsg = extractAxiosError(error);
			log('verifyPhoneOtp:ERROR', errMsg);
			throw new Error(errMsg || 'Failed to verify phone number');
		}
	},

	// Get user profile based on persisted role
	getProfile: async () => {
		log('getProfile:START');
		try {
			const role = await UserRoleStorage.getRole();

			const isSP = true
			// ALL USERS ARE SERVICE PROVIDERS 
			// IS SP iS ALWAYS TRUE
			//role === UserRole.SERVICE_PROVIDER
			const endpoint = isSP
				? ENDPOINTS.getMeServiceProvider
				: ENDPOINTS.getMeServiceUser;
			let response;

			const token = await TokenManager.getToken();
			const refreshToken = await TokenManager.getRefreshToken();
			if (!token || !refreshToken) throw new Error('Not Authorized');
			//console.log('getProfile:GET', { role, });
			response = await api.get(endpoint);
			//console.log('getProfile:RESPONSE', response)
			if (response.data) {
				//console.log('getProfile:SUCCESS', response.data);

				let userReturn = {};
				//different response types from the backend
				if (isSP) {
					userReturn = { ...response.data, ...response.data.user, user: null }
					//console.log('getProfile:userReturn', userReturn)
				} else {
					userReturn = response.data.data;
				}
				userReturn = { ...userReturn, role }

				return userReturn
			}
			log('getProfile:FAIL', response.data);
			throw new Error('Failed to get user profile');
		} catch (error) {
			const errMsg = extractAxiosError(error);
			//console.log('getProfile:ERROR', errMsg);
			throw new Error(errMsg || 'Failed to get user profile');
		}
	},

	// Get public service user profile by ID
	getServiceUserPublic: async (id: string): Promise<PublicServiceUserResponse["data"]> => {
		log('getServiceUserPublic:START', { id });
		try {
			log('getServiceUserPublic:GET', { endpoint: ENDPOINTS.getServiceUserPublic(id) });
			const response = await api.get<PublicServiceUserResponse>(ENDPOINTS.getServiceUserPublic(id));
			log('getServiceUserPublic:RESPONSE', response.data);
			// backend may return either { data } or direct object
			if (response.data && "data" in response.data) {
				return response.data.data;

			}
			throw new Error('Failed to get public service user');
		} catch (error) {
			const errMsg = extractAxiosError(error);
			log('getServiceUserPublic:ERROR', errMsg);
			throw new Error(errMsg || 'Failed to get public service user');
		}
	},
}
