import AsyncStorage from '@react-native-async-storage/async-storage';

const ACTIVE_LEAD_ID_KEY = 'active_lead_id_keey';

export const getActiveLeadId = async (): Promise<string | null> => {
  try {
    const leadId = await AsyncStorage.getItem(ACTIVE_LEAD_ID_KEY);
    return leadId;
  } catch (error) {
    console.error('Error getting active lead ID:', error);
    return null;
  }
};

export const setActiveLeadId = async (leadId: string): Promise<void> => {
  try {
    await AsyncStorage.setItem(ACTIVE_LEAD_ID_KEY, leadId);
  } catch (error) {
    console.error('Error setting active lead ID:', error);
    throw error;
  }
};

export const clearActiveLeadId = async (): Promise<void> => {
  try {
    await AsyncStorage.removeItem(ACTIVE_LEAD_ID_KEY);
  } catch (error) {
    console.error('Error clearing active lead ID:', error);
    throw error;
  }
};
