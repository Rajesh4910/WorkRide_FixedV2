import AsyncStorage from '@react-native-async-storage/async-storage';

const Keys = {
  role: 'workride.role',
  name: 'workride.name',
};

export async function getRole(): Promise<string | null> {
  return AsyncStorage.getItem(Keys.role);
}
export async function setRole(value: string) {
  await AsyncStorage.setItem(Keys.role, value);
}
export async function clearRole() {
  await AsyncStorage.removeItem(Keys.role);
}

export async function getName(): Promise<string | null> {
  return AsyncStorage.getItem(Keys.name);
}
export async function setName(value: string) {
  await AsyncStorage.setItem(Keys.name, value);
}
