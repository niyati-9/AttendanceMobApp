import React, { useContext, useState } from 'react';
import { Text, StyleSheet, TouchableOpacity, Alert, ScrollView, View } from 'react-native';
import AuthContext from '../contexts/AuthContext';
import AppInput from '../components/AppInput';
import AppButton from '../components/AppButton';
import LoadingOverlay from '../components/LoadingOverlay';
import demoAccounts from '../constants/demoAccounts';

export default function LoginScreen({ navigation }) {
  const { signIn } = useContext(AuthContext);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const onSubmit = async () => {
    if (!username || !password) {
      Alert.alert('Validation', 'Username and password are required.');
      return;
    }

    setLoading(true);
    try {
      await signIn({ username, password });
    } catch (error) {
      Alert.alert('Login failed', error.message || 'Unable to sign in.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Welcome back</Text>
      <Text style={styles.subtitle}>Sign in with your backend account to load live attendance data.</Text>
      <AppInput
        label="Username or Email"
        value={username}
        onChangeText={setUsername}
        autoCapitalize="none"
      />
      <AppInput label="Password" value={password} onChangeText={setPassword} secureTextEntry />
      <AppButton label="Sign In" onPress={onSubmit} />
      <Text style={styles.demoTitle}>Quick Login (Demo)</Text>
      <View style={styles.demoButtonsContainer}>
        {demoAccounts.slice(0, 3).map((account) => (
          <TouchableOpacity
            key={`${account.username}-btn`}
            style={styles.demoButton}
            onPress={async () => {
              setLoading(true);
              try {
                await signIn({ username: account.username, password: account.password });
              } catch (error) {
                Alert.alert('Login failed', error.message || 'Unable to sign in.');
              } finally {
                setLoading(false);
              }
            }}
          >
            <Text style={styles.demoButtonText}>{account.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <TouchableOpacity onPress={() => navigation.navigate('Signup')} style={styles.linkContainer}>
        <Text style={styles.linkText}>Don't have an account? Sign up</Text>
      </TouchableOpacity>
      {loading && <LoadingOverlay />}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 24,
    backgroundColor: '#F8FBFF',
    justifyContent: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    marginBottom: 8,
    color: '#071A3D',
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 24,
    color: '#4D5F7A',
  },
  demoTitle: {
    fontSize: 14,
    fontWeight: '600',
    marginTop: 24,
    marginBottom: 12,
    color: '#7B8497',
  },
  demoButtonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 18,
    gap: 8,
  },
  demoButton: {
    flex: 1,
    backgroundColor: '#E8F0FF',
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#0066CC',
    alignItems: 'center',
  },
  demoButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#0066CC',
  },
  linkContainer: {
    marginTop: 18,
    alignItems: 'center',
  },
  linkText: {
    color: '#0066CC',
    fontWeight: '600',
  },
});
