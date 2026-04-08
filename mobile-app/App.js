import 'react-native-gesture-handler';
import React, { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, View, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import AuthContext from './contexts/AuthContext';
import AuthNavigator from './navigation/AuthNavigator';
import AppNavigator from './navigation/AppNavigator';
import authService from './services/authService';
import { initializeApiUrl, setAuthFailureHandler } from './services/api';

export default function App() {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setAuthFailureHandler(async () => {
      await authService.clearSession();
      setUser(null);
    });

    const bootstrapApp = async () => {
      try {
        await initializeApiUrl();
        // Don't automatically load session - always start with login screen
      } catch (error) {
        // Handle initialization error if needed
      } finally {
        setIsLoading(false);
      }
    };

    bootstrapApp();

    return () => {
      setAuthFailureHandler(null);
    };
  }, []);

  const authContext = useMemo(
    () => ({
      user,
      signIn: async (credentials) => {
        const signedInUser = await authService.login(credentials);
        setUser(signedInUser);
        return signedInUser;
      },
      signUp: async (payload) => {
        const registeredUser = await authService.signup(payload);
        setUser(registeredUser);
        return registeredUser;
      },
      signOut: async () => {
        await authService.logout();
        setUser(null);
      },
    }),
    [user]
  );

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#0066CC" />
      </View>
    );
  }

  return (
    <AuthContext.Provider value={authContext}>
      <NavigationContainer>
        {user ? <AppNavigator /> : <AuthNavigator />}
      </NavigationContainer>
    </AuthContext.Provider>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F2F5F9',
  },
});
