import React, { useContext, useState } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import AuthContext from '../contexts/AuthContext';
import AppInput from '../components/AppInput';
import AppButton from '../components/AppButton';
import LoadingOverlay from '../components/LoadingOverlay';

export default function SignupScreen() {
  const { signUp } = useContext(AuthContext);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const onSubmit = async () => {
    if (!fullName || !email || !password || !confirmPassword) {
      Alert.alert('Validation', 'All fields are required.');
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert('Validation', 'Passwords do not match.');
      return;
    }

    setLoading(true);
    try {
      await signUp({ fullName, email, password });
      Alert.alert('Success', 'Your account request has been submitted.');
    } catch (error) {
      Alert.alert('Signup failed', error.message || 'Unable to register.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create account</Text>
      <Text style={styles.subtitle}>Enter your details to join the Super App.</Text>
      <AppInput label="Full name" value={fullName} onChangeText={setFullName} />
      <AppInput label="Email" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />
      <AppInput label="Password" value={password} onChangeText={setPassword} secureTextEntry />
      <AppInput label="Confirm password" value={confirmPassword} onChangeText={setConfirmPassword} secureTextEntry />
      <AppButton label="Request Signup" onPress={onSubmit} />
      <Text style={styles.note}>
        Note: this app currently uses backend user creation via API support. If signup is unavailable, please ask your administrator to create an account.
      </Text>
      {loading && <LoadingOverlay />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#F8FBFF',
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#071A3D',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 22,
    color: '#4D5F7A',
  },
  note: {
    marginTop: 20,
    color: '#5F6F88',
    fontSize: 14,
    lineHeight: 20,
  },
});
