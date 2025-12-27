import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import { HostDashboardScreen } from '@/screens/host/HostDashboardScreen';
import { HostCreateRideScreen } from '@/screens/host/HostCreateRideScreen';
import { HostRequestsScreen } from '@/screens/host/HostRequestsScreen';
import { HostEarningsScreen } from '@/screens/host/HostEarningsScreen';

import { HeaderMessageButton } from '@/components/HeaderMessageButton';
import { useHostInbox } from '@/state/HostInboxContext';

export type HostTabParamList = {
  HostHome: undefined;
  HostCreate: undefined;
  HostRequests: undefined;
  HostEarnings: undefined;
};

const Tab = createBottomTabNavigator<HostTabParamList>();

export function HostTabs() {
  const { unreadCount } = useHostInbox();

  return (
    <Tab.Navigator screenOptions={{ headerShown: true, tabBarHideOnKeyboard: true }}>
      <Tab.Screen
        name="HostHome"
        component={HostDashboardScreen}
        options={({ navigation }) => ({
          title: 'Dashboard',
          headerRight: () => (
            <HeaderMessageButton
              unreadCount={unreadCount}
              onPress={() => navigation.navigate('HostRequests')}
            />
          ),
        })}
      />

      <Tab.Screen
        name="HostCreate"
        component={HostCreateRideScreen}
        options={({ navigation }) => ({
          title: 'Create Ride',
          headerRight: () => (
            <HeaderMessageButton
              unreadCount={unreadCount}
              onPress={() => navigation.navigate('HostRequests')}
            />
          ),
        })}
      />

      <Tab.Screen
        name="HostRequests"
        component={HostRequestsScreen}
        options={({ navigation }) => ({
          title: 'Requests',
          headerRight: () => (
            <HeaderMessageButton
              unreadCount={unreadCount}
              onPress={() =>
                navigation.getParent()?.navigate('Chat', {
                  threadId: 'req_rider_citycentre_001',
                  title: 'Rider • City Centre',
                })
              }
            />
          ),
        })}
      />

      <Tab.Screen
        name="HostEarnings"
        component={HostEarningsScreen}
        options={({ navigation }) => ({
          title: 'Earnings',
          headerRight: () => (
            <HeaderMessageButton
              unreadCount={unreadCount}
              onPress={() => navigation.navigate('HostRequests')}
            />
          ),
        })}
      />
    </Tab.Navigator>
  );
}
