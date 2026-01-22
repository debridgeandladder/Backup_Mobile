import { ENDPOINTS } from "@/consts/endpoints";
import api from "@/libs/axios";
import { log } from "@/libs/logger";
import { extractAxiosError } from "@/utils/extractAxiosError";
import { PublicServiceProviderProfile } from "../types";



export const ProfileApiService = {
	getPublicProvider: async (id: string) => {
		log("getPublicProvider:START", { id });
		try {
			log("getPublicProvider:GET", { endpoint: ENDPOINTS.getServiceProviderPublic(id), id });
			const res = await api.get<PublicServiceProviderProfile>(ENDPOINTS.getServiceProviderPublic(id));
			log("getPublicProvider:SUCCESS", res.data);
			return res.data;
		} catch (error) {
			const errMsg = extractAxiosError(error);
			log("getPublicProvider:ERROR", errMsg);
			throw new Error(errMsg || "Failed to get public provider");
		}
	},

	getVerificationStatus: async (userId: string) => {
		log("getVerificationStatus:START", { userId });
		try {
			const endpoint = `/auth/verification-status/${userId}`;
			log("getVerificationStatus:GET", { endpoint, userId });
			const res = await api.get(endpoint);
			log("getVerificationStatus:SUCCESS", res.data.data);
			return res.data.data;
		} catch (error) {
			const errMsg = extractAxiosError(error);
			log("getVerificationStatus:ERROR", errMsg);
			throw new Error(errMsg || "Failed to get verification status");
		}
	},

	updateServiceProvider: async (data: { full_name?: string; phone_number?: string; bio?: string; }) => {
		log("updateServiceProvider:START", { data });

		try {
			log("updateServiceProvider:PUT", { endpoint: ENDPOINTS.updateServiceProvider, data });
			const res = await api.put(ENDPOINTS.updateServiceProvider, data);
			console.log("updateServiceProvider:SUCCESS", res.data);
			return res.data;
		} catch (error) {
			const errMsg = extractAxiosError(error);
			log("updateServiceProvider:ERROR", errMsg);
			throw new Error(errMsg || "Failed to update service provider");
		}
	},
};
