// src/context/AuthContext.tsx
import React, { createContext, useEffect, useState, ReactNode } from 'react';
import jwt_decode from 'jwt-decode';

type User = { id?: string; email?: string; name?: string } | null | undefined;
type AuthContextType = {
  user: User;
  loading: boolean;
  login: (token: string) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType>({
  user: undefined,
  loading: true,
  login: () => {},
  logout: () => {},
});

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User>(undefined); // undefined = not checked yet
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Safely read token once on mount
    try {
      const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
      if (token) {
        // try decode — optional server validation can be added
        const decoded: any = jwt_decode(token);
        setUser({ id: decoded.id, email: decoded.email, name: decoded.name });
      } else {
        setUser(null); // explicitly not logged in
      }
    } catch (err) {
      console.warn('Auth restore failed', err);
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  const login = (token: string) => {
    localStorage.setItem('token', token);
    try {
      const decoded: any = jwt_decode(token);
      setUser({ id: decoded.id, email: decoded.email, name: decoded.name });
    } catch {
      setUser(null);
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
