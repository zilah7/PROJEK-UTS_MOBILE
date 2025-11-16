// context/AuthContext.tsx
import React, { createContext, ReactNode, useContext, useState } from 'react';

// Tipe user sederhana
type User = { id: string; name: string } | null;

// Tipe untuk nilai context
interface AuthContextType {
  user: User;
  isLoggedIn: boolean;
  login: (u: { id: string; name: string }) => void;
  logout: () => void;
}

// Buat context dengan nilai default
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Buat Provider Component
export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User>(null);

  // Demo: login menerima user object
  const login = (u: { id: string; name: string }) => {
    console.log('User logged in', u);
    setUser(u);
  };

  const logout = () => {
    console.log('User logged out');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, isLoggedIn: !!user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// Buat custom hook untuk menggunakan context
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};