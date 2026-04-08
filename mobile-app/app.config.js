import 'dotenv/config';

export default {
  expo: {
    name: 'CV Super App',
    slug: 'cv-super-app',
    version: '1.0.0',
    orientation: 'portrait',
    platforms: ['ios', 'android', 'web'],
    plugins: ['expo-font'],
    extra: {
      API_URL: process.env.EXPO_PUBLIC_API_URL || process.env.API_URL || '',
    },
  },
};
