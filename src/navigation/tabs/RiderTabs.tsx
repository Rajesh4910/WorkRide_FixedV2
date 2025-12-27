import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { RiderHomeScreen } from '@/screens/rider/RiderHomeScreen';
import { RiderTripsScreen } from '@/screens/rider/RiderTripsScreen';
import { RiderAccountScreen } from '@/screens/rider/RiderAccountScreen';

export type RiderTabParamList = {
  RiderHome: undefined;
  RiderTrips: undefined;
  RiderAccount: undefined;
};

const Tab = createBottomTabNavigator<RiderTabParamList>();

export function RiderTabs() {
  return (
    <Tab.Navigator screenOptions={{ headerShown: true, tabBarHideOnKeyboard: true }}>
      <Tab.Screen name="RiderHome" component={RiderHomeScreen} options={{ title: 'Find a Ride' }} />
      <Tab.Screen name="RiderTrips" component={RiderTripsScreen} options={{ title: 'Activity' }} />
      <Tab.Screen name="RiderAccount" component={RiderAccountScreen} options={{ title: 'Account' }} />
    </Tab.Navigator>
  );
}
