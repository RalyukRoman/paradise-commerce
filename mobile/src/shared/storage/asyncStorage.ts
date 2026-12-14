import AsyncStorage             from '@react-native-async-storage/async-storage';
import type { KeyValueStorage } from './keyValueStorage';

export const asyncKeyValueStorage: KeyValueStorage = {
  getItem:    (key)        => AsyncStorage.getItem(key),
  setItem:    (key, value) => AsyncStorage.setItem(key, value),
  removeItem: (key)        => AsyncStorage.removeItem(key),
};
