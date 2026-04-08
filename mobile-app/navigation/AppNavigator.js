import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import HomeScreen from '../screens/HomeScreen';
import ProfileScreen from '../screens/ProfileScreen';
import AttendanceNavigator from './AttendanceNavigator';
import ModulePlaceholderScreen from '../screens/ModulePlaceholderScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function ModulesStack() {
  return (
    <Stack.Navigator initialRouteName="Home">
      <Stack.Screen name="Home" component={HomeScreen} options={{ headerTitle: 'Super App' }} />
      <Stack.Screen
        name="AttendanceModule"
        component={AttendanceNavigator}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="LibraryModule"
        component={ModulePlaceholderScreen}
        options={{ title: 'Library' }}
      />
      <Stack.Screen
        name="EventifyModule"
        component={ModulePlaceholderScreen}
        options={{ title: 'Eventify' }}
      />
    </Stack.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <Tab.Navigator
      initialRouteName="HomeTab"
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ color, size }) => {
          let iconName = 'apps-outline';
          if (route.name === 'HomeTab') iconName = 'home-outline';
          if (route.name === 'Profile') iconName = 'person-outline';
          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen
        name="HomeTab"
        component={ModulesStack}
        options={{ title: 'Home' }}
      />
      <Tab.Screen name="Profile" component={ProfileScreen} options={{ title: 'Profile' }} />
    </Tab.Navigator>
  );
}
