import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { HostTabs } from '@/navigation/tabs/HostTabs';
import { ChatScreen } from '@/screens/chat/ChatScreen';
import { HostInboxProvider } from '@/state/HostInboxContext';

export type HostStackParamList = {
  HostRootTabs: undefined;
  Chat: { threadId: string; title?: string };
};

const Stack = createNativeStackNavigator<HostStackParamList>();

export function HostStack() {
  return (
    <HostInboxProvider>
      <Stack.Navigator>
        <Stack.Screen
          name="HostRootTabs"
          component={HostTabs}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Chat"
          component={ChatScreen}
          options={({ route }) => ({ title: route.params?.title ?? 'Chat' })}
        />
      </Stack.Navigator>
    </HostInboxProvider>
  );
}
