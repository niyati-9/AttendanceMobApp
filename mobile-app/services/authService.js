import * as SecureStore from 'expo-secure-store';
import api, { setAuthToken } from './api';

const SESSION_KEY = 'CV_SUPER_APP_SESSION';

const saveSession = async (session) => {
  await SecureStore.setItemAsync(SESSION_KEY, JSON.stringify(session));
};

const loadSession = async () => {
  const stored = await SecureStore.getItemAsync(SESSION_KEY);
  if (!stored) return null;
  const session = JSON.parse(stored);
  if (!session?.token || !session?.user) {
    await clearSession();
    return null;
  }
  setAuthToken(session.token || null);
  return session.user || null;
};

const clearSession = async () => {
  await SecureStore.deleteItemAsync(SESSION_KEY);
  setAuthToken(null);
};

const login = async ({ username, password }) => {
  const identifier = username.trim();
  const payload = {
    password,
    ...(identifier.includes('@') ? { email: identifier } : { username: identifier }),
  };

  const data = await api.post('/api/auth/login/', payload);
  if (!data.user || !data.token) {
    throw new Error(data.detail || 'Login failed.');
  }
  setAuthToken(data.token);
  const user = {
    username: data.user.username,
    email: data.user.email,
    role: data.user.role,
    fullName: data.user.full_name || data.user.username,
  };
  await saveSession({ user, token: data.token });
  return user;
};

const logout = async () => {
  try {
    await api.post('/api/auth/logout/');
  } catch (error) {
    console.warn('Logout request failed', error.message);
  }
  await clearSession();
};

const signup = async ({ fullName, email, password }) => {
  const data = await api.post('/api/auth/signup/', { full_name: fullName, email, password });
  if (!data.user || !data.token) {
    throw new Error(data.detail || 'Signup failed.');
  }
  setAuthToken(data.token);
  const user = {
    username: data.user.username,
    email: data.user.email,
    role: data.user.role,
    fullName: data.user.full_name || data.user.username,
  };
  await saveSession({ user, token: data.token });
  return user;
};

export default {
  login,
  logout,
  signup,
  loadSession,
  clearSession,
};
