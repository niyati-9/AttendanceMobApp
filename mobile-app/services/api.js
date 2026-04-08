import axios from 'axios';
import Constants from 'expo-constants';

const normalizeUrl = (value) => value?.trim().replace(/\/+$/, '');

const getConfiguredApiUrl = () => {
  return normalizeUrl(
    Constants.expoConfig?.extra?.API_URL ||
      Constants.manifest?.extra?.API_URL ||
      process.env.EXPO_PUBLIC_API_URL ||
      process.env.API_URL ||
      ''
  );
};

const getExpoHost = () => {
  const hostUri =
    Constants.expoConfig?.hostUri ||
    Constants.manifest2?.extra?.expoClient?.hostUri ||
    Constants.manifest?.debuggerHost ||
    '';

  if (!hostUri) {
    return null;
  }

  return hostUri.split(':')[0];
};

const getDefaultApiUrl = () => {
  const expoHost = getExpoHost();
  if (expoHost && expoHost !== 'localhost' && expoHost !== '127.0.0.1') {
    return `http://${expoHost}:8001`;
  }
  return 'http://127.0.0.1:8001';
};

const DEFAULT_API_URL = getConfiguredApiUrl() || getDefaultApiUrl();
let currentApiUrl = DEFAULT_API_URL;
let authFailureHandler = null;

const apiClient = axios.create({
  baseURL: currentApiUrl,
  timeout: 10000,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
});

let authToken = null;

export const setAuthToken = (token) => {
  authToken = token;
  apiClient.defaults.headers.common.Authorization = token ? `Token ${token}` : undefined;
};

export const setAuthFailureHandler = (handler) => {
  authFailureHandler = handler;
};

export const initializeApiUrl = async () => {
  currentApiUrl = DEFAULT_API_URL;
  apiClient.defaults.baseURL = currentApiUrl;
  return currentApiUrl;
};

export const getApiUrl = () => currentApiUrl;

export const apiRequest = async (options) => {
  try {
    const response = await apiClient(options);
    return response.data;
  } catch (error) {
    if (error.response?.status === 401) {
      await authFailureHandler?.();
      throw new Error('Your session has expired. Please sign in again.');
    }
    if (error.response?.status === 403) {
      throw new Error('Access denied. You do not have permission to access this resource.');
    }
    if (error.response?.status === 404) {
      throw new Error('Resource not found on the backend.');
    }
    if (error.response?.data) {
      throw new Error(
        error.response.data.detail ||
          error.response.data.error ||
          JSON.stringify(error.response.data)
      );
    }
    if (error.code === 'ECONNABORTED') {
      throw new Error(`Request timeout. Cannot reach backend at ${currentApiUrl}. Check your network connection.`);
    }
    if (error.message === 'Network Error' || error.message.includes('ENOTFOUND') || error.message.includes('ECONNREFUSED')) {
      throw new Error(`Cannot reach backend at ${currentApiUrl}. Ensure the server is running and accessible.`);
    }
    throw new Error(error.message || 'Network request failed');
  }
};

export default {
  get: (path, config) => apiRequest({ method: 'get', url: path, ...config }),
  post: (path, data, config) => apiRequest({ method: 'post', url: path, data, ...config }),
};
