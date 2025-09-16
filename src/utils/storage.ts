import AsyncStorage from '@react-native-async-storage/async-storage';
import { AppMode } from '../types';

const SETTINGS_KEY = 'clearview-settings';

export interface StoredSettings {
  zoom: number;
  brightness: number;
  contrast: number;
  showGuides: boolean;
  currentModeId: string;
}

export const StorageUtils = {
  async saveSettings(settings: StoredSettings): Promise<void> {
    try {
      await AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    } catch (error) {
      console.error('설정 저장 오류:', error);
    }
  },

  async loadSettings(): Promise<StoredSettings | null> {
    try {
      const settingsJson = await AsyncStorage.getItem(SETTINGS_KEY);
      if (settingsJson) {
        return JSON.parse(settingsJson);
      }
      return null;
    } catch (error) {
      console.error('설정 로드 오류:', error);
      return null;
    }
  },

  async clearSettings(): Promise<void> {
    try {
      await AsyncStorage.removeItem(SETTINGS_KEY);
    } catch (error) {
      console.error('설정 삭제 오류:', error);
    }
  }
};