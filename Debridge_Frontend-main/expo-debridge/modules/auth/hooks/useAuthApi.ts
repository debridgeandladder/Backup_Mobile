import { useMutation, UseMutationOptions, useQuery, UseQueryOptions } from '@tanstack/react-query';
import { authKeys } from '../constants/auth-query-keys';
import { AuthService } from '../services/auth-service';
import { ProfileService } from '../services/profile-service';
import { LoginEndpointData, LoginResponse, ProviderSignupEndpointData, SignupContextType, SignupEndpointData, SignupResponse, userInfoResponse } from '../types';

// Extra local types for responses not explicitly modeled yet
type VerificationStatus = {
	emailverified: boolean;
	phoneverified: boolean;
	isActive: boolean;
};

type PasswordCommonResponse = { status?: string; message?: string };

// Queries
export const useProfileQuery = (options?: UseQueryOptions<userInfoResponse, Error>) =>
	useQuery<userInfoResponse, Error>({
		queryKey: authKeys.profile(),
		queryFn: () => AuthService.getProfile() as Promise<userInfoResponse>,
		staleTime: 1000 * 60 * 2,
		...(options ?? {}),
	});

export const useUnverifiedProfileQuery = (options?: UseQueryOptions<SignupResponse['data'], Error>) =>
	useQuery<SignupResponse['data'], Error>({
		queryKey: authKeys.unverifiedProfile(),
		queryFn: () => AuthService.getUnverifiedProfile() as Promise<SignupResponse['data']>,
		staleTime: 1000 * 60 * 2,
		...(options ?? {}),
	});

export const usePublicServiceUserQuery = (id: string | undefined, enabled: boolean = true, options?: UseQueryOptions<unknown, Error>) =>
	useQuery<unknown, Error>({
		queryKey: id ? [...authKeys.all, 'publicServiceUser', id] : [...authKeys.all, 'publicServiceUser'],
		queryFn: async () => {
			if (!id) return null as unknown as Promise<unknown>;
			return AuthService.getServiceUserPublic(id);
		},
		enabled: enabled && Boolean(id),
		staleTime: 1000 * 60 * 2,
		...(options ?? {}),
	});

export const useVerificationStatusQuery = (userId: string | undefined, enabled: boolean = true, options?: UseQueryOptions<VerificationStatus, Error>) =>
	useQuery<VerificationStatus, Error>({
		queryKey: userId ? [...authKeys.all, 'verificationStatus', userId] : [...authKeys.all, 'verificationStatus'],
		queryFn: () => userId ? AuthService.getVerificationStatus(userId) as Promise<VerificationStatus> : null as unknown as Promise<VerificationStatus>,
		enabled: enabled && Boolean(userId),
		staleTime: 1000 * 60 * 2,
		...(options ?? {}),
	});

// Mutations
export const useLoginMutation = (options?: UseMutationOptions<LoginResponse['data'], Error, LoginEndpointData>) =>
	useMutation<LoginResponse['data'], Error, LoginEndpointData>({
		mutationFn: (payload) => AuthService.loginWithEmail(payload) as Promise<LoginResponse['data']>,
		...(options ?? {}),
	});

export const useLogoutMutation = (options?: UseMutationOptions<void, Error, void>) =>
	useMutation<void, Error, void>({
		mutationFn: () => AuthService.logout(),
		...(options ?? {}),
	});

export const useSignupServiceProviderMutation = (
	setNewUserInfo: SignupContextType['setNewUserInfo'],
	options?: UseMutationOptions<SignupResponse, Error, Omit<ProviderSignupEndpointData, 'method' | 'role'>>,
) =>
	useMutation<SignupResponse, Error, Omit<ProviderSignupEndpointData, 'method' | 'role'>>({
		mutationFn: (payload) => AuthService.signupEmailServiceProvider(payload, setNewUserInfo) as Promise<SignupResponse>,
		...(options ?? {}),
	});

export const useSignupServiceUserMutation = (
	setNewUserInfo: SignupContextType['setNewUserInfo'],
	options?: UseMutationOptions<SignupResponse, Error, Omit<SignupEndpointData, 'method' | 'role'>>,
) =>
	useMutation<SignupResponse, Error, Omit<SignupEndpointData, 'method' | 'role'>>({
		mutationFn: (payload) => AuthService.signupEmailServiceUser(payload, setNewUserInfo) as Promise<SignupResponse>,
		...(options ?? {}),
	});

export const useVerifyEmailMutation = (options?: UseMutationOptions<{ status: string } | unknown, Error, { userId: string; otp: string }>) =>
	useMutation<{ status: string } | unknown, Error, { userId: string; otp: string }>({
		mutationFn: ({ userId, otp }) => AuthService.verifyEmail(userId, otp),
		...(options ?? {}),
	});

export const useResendEmailVerificationMutation = (options?: UseMutationOptions<{ status: string } | unknown, Error, { userId: string }>) =>
	useMutation<{ status: string } | unknown, Error, { userId: string }>({
		mutationFn: ({ userId }) => AuthService.resendEmailVerification(userId),
		...(options ?? {}),
	});

export const useSendPhoneOtpMutation = (options?: UseMutationOptions<{ status: string } | unknown, Error, { phone_number: string }>) =>
	useMutation<{ status: string } | unknown, Error, { phone_number: string }>({
		mutationFn: ({ phone_number }) => ProfileService.sendPhoneOtp(phone_number),
		...(options ?? {}),
	});

export const useVerifyPhoneOtpMutation = (options?: UseMutationOptions<{ status: string } | unknown, Error, { phone_number: string; otp: string }>) =>
	useMutation<{ status: string } | unknown, Error, { phone_number: string; otp: string }>({
		mutationFn: ({ phone_number, otp }) => ProfileService.verifyPhoneOtp(phone_number, otp),
		...(options ?? {}),
	});

export const useGoogleSignInMutation = (options?: UseMutationOptions<unknown, Error, void>) =>
	useMutation<unknown, Error, void>({
		mutationFn: () => AuthService.googleSignIn(),
		...(options ?? {}),
	});

export const usePasswordResetRequestMutation = (options?: UseMutationOptions<PasswordCommonResponse, Error, { email: string }>) =>
	useMutation<PasswordCommonResponse, Error, { email: string }>({
		mutationFn: ({ email }) => AuthService.requestPasswordReset(email),
		...(options ?? {}),
	});

export const usePasswordResetMutation = (options?: UseMutationOptions<PasswordCommonResponse, Error, Record<string, unknown>>) =>
	useMutation<PasswordCommonResponse, Error, Record<string, unknown>>({
		mutationFn: (payload) => AuthService.resetPassword(payload),
		...(options ?? {}),
	});



