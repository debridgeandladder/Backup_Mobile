import AsyncStorage from '@react-native-async-storage/async-storage';

const PENDING_TAGS_KEY = '@pending_provider_tags';

type PendingTags = {
  userId: string;
  tagIds: string[];
};

export const savePendingTags = async (userId: string, tagIds: string[]): Promise<boolean> => {
  try {
    const data = JSON.stringify({ userId, tagIds });
    await AsyncStorage.setItem(`${PENDING_TAGS_KEY}:${userId}`, data);
    return true;
  } catch (error) {
    console.error('Error saving pending tags:', error);
    return false;
  }
};

export const getPendingTags = async (userId: string): Promise<PendingTags | null> => {
  try {
    const data = await AsyncStorage.getItem(`${PENDING_TAGS_KEY}:${userId}`);
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.error('Error getting pending tags:', error);
    return null;
  }
};

export const removePendingTags = async (userId: string): Promise<boolean> => {
  try {
    await AsyncStorage.removeItem(`${PENDING_TAGS_KEY}:${userId}`);
    return true;
  } catch (error) {
    console.error('Error removing pending tags:', error);
    return false;
  }
};
