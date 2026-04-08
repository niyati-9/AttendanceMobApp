import React from 'react';

const AuthContext = React.createContext({
  user: null,
  signIn: async () => {},
  signUp: async () => {},
  signOut: async () => {},
});

export default AuthContext;
