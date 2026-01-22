import AsyncStorage from "@react-native-async-storage/async-storage";
import { UserRole } from "../types";

const USER_ROLE_KEY = 'user_role';

export const UserRoleStorage = {
    setRole: async (role: UserRole) => {
        await AsyncStorage.setItem(USER_ROLE_KEY, role);
    },
    getRole: async (): Promise<UserRole | null> => {
        const role = await AsyncStorage.getItem(USER_ROLE_KEY) as UserRole;
        return role;
    },
    clearRole: async () => {
        await AsyncStorage.removeItem(USER_ROLE_KEY);
    },
};
