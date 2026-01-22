import axios, { AxiosInstance } from 'axios';
import { isInDev } from '@/utils';
import { Platform } from 'react-native';

const prodHost = process.env.EXPO_PUBLIC_BACKEND_URL;
const localhost = '172.20.10.10';
const androidHost = '10.0.2.2';

const api = axios.create({
	baseURL: `http://${isInDev() ? (Platform.OS === 'android' ? androidHost : localhost) : prodHost}:3000/api`,
	timeout: 60000,
});

export const initErrorHandler = (api: AxiosInstance) => {
	api.interceptors.response.use(
		(response) => response,
		(error) => {
			return Promise.reject(new Error('Something went wrong, please try again later'));
		}
	);
};

export default api;
