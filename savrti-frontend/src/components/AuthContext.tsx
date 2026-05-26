import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '../types';
import { MOCK_USER_ID } from '../lib/api';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock user for non-authenticated mode
const mockUser: User = {
  id: MOCK_USER_ID,
  name: 'Guest User',
  email: 'guest@savrti.com',
  userType: 'INDIVIDUAL'
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user] = useState<User>(mockUser);

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: true }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
