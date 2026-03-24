// Fallback storage implementation for Expo Go
let storageCache: Record<string, string> = {};

export const safeAsyncStorage = {
  async getItem(key: string): Promise<string | null> {
    try {
      // Try to use native AsyncStorage
      const AsyncStorage = require('@react-native-async-storage/async-storage').default;
      return await AsyncStorage.getItem(key);
    } catch (error) {
      // Fallback to memory cache
      return storageCache[key] || null;
    }
  },

  async setItem(key: string, value: string): Promise<void> {
    try {
      // Try to use native AsyncStorage
      const AsyncStorage = require('@react-native-async-storage/async-storage').default;
      await AsyncStorage.setItem(key, value);
    } catch (error) {
      // Fallback to memory cache
      storageCache[key] = value;
    }
  },

  async removeItem(key: string): Promise<void> {
    try {
      // Try to use native AsyncStorage
      const AsyncStorage = require('@react-native-async-storage/async-storage').default;
      await AsyncStorage.removeItem(key);
    } catch (error) {
      // Fallback to memory cache
      delete storageCache[key];
    }
  },

  async clear(): Promise<void> {
    try {
      // Try to use native AsyncStorage
      const AsyncStorage = require('@react-native-async-storage/async-storage').default;
      await AsyncStorage.clear();
    } catch (error) {
      // Fallback to memory cache
      storageCache = {};
    }
  },
};
