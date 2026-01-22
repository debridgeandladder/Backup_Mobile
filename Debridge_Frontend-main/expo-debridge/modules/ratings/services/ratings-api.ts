import api from '@/libs/axios';
import { ENDPOINTS } from '@/consts/endpoints';
import { Rating, RatingSummary, SubmitRatingRequest } from '../types';



export const RatingsApi = {
  createRating: async (data: SubmitRatingRequest): Promise<Rating> => {
    const response = await api.post(ENDPOINTS.createRating, data);
    return response.data.data;
  },

  getProviderRatings: async (providerId: string): Promise<Rating[]> => {
    const response = await api.get(ENDPOINTS.getProviderRatings(providerId));
    console.log("RATINGS", response.data)
    return response.data;
  },

  getProviderScore: async (providerId: string): Promise<{ provider_id: string, rating_percentage: number }> => {
    const response = await api.get(ENDPOINTS.getProviderScore(providerId));
    return response.data;
  },
};
