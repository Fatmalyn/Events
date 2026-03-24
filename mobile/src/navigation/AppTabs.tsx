import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Text } from 'react-native';
import EventsScreen from '../screens/EventsScreen';
import EventDetailScreen from '../screens/EventDetailScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator();
const EventStack = createNativeStackNavigator();

function EventsStackNavigator() {
  return (
    <EventStack.Navigator>
      <EventStack.Screen
        name="EventsList"
        component={EventsScreen}
        options={{ title: 'Événements', headerTitleStyle: { fontWeight: '600' } }}
      />
      <EventStack.Screen
        name="EventDetail"
        component={EventDetailScreen}
        options={{ title: 'Détail', headerTitleStyle: { fontWeight: '600' } }}
      />
    </EventStack.Navigator>
  );
}

export default function AppTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#6366f1',
        tabBarInactiveTintColor: '#94a3b8',
        tabBarStyle: {
          borderTopColor: '#e2e8f0',
          paddingBottom: 6,
          paddingTop: 6,
          height: 60,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '500',
        },
      }}
    >
      <Tab.Screen
        name="Events"
        component={EventsStackNavigator}
        options={{
          tabBarLabel: 'Événements',
          tabBarIcon: ({ color }) => (
            <Text style={{ fontSize: 20, color }}>📅</Text>
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          headerShown: true,
          title: 'Profil',
          headerTitleStyle: { fontWeight: '600' },
          tabBarLabel: 'Profil',
          tabBarIcon: ({ color }) => (
            <Text style={{ fontSize: 20, color }}>👤</Text>
          ),
        }}
      />
    </Tab.Navigator>
  );
}
