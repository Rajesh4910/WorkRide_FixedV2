import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAuth } from '@/state/AuthContext';
import { LoadingScreen } from '@/screens/LoadingScreen';
import { RoleSelectionScreen } from '@/screens/RoleSelectionScreen';
import { HostStack } from './HostStack';
import { RiderTabs } from './tabs/RiderTabs';

export type RootStackParamList = {
  RoleSelection: undefined;
  HostStack: undefined;
  RiderTabs: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  const { isReady, role } = useAuth();

  if (!isReady) return <LoadingScreen />;

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {!role ? (
        <Stack.Screen name="RoleSelection" component={RoleSelectionScreen} />
      ) : role === 'HOST' ? (
        <Stack.Screen name="HostStack" component={HostStack} />
      ) : (
        <Stack.Screen name="RiderTabs" component={RiderTabs} />
      )}
    </Stack.Navigator>
  );
}
