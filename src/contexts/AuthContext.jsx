import { createContext, useContext, useState, useCallback } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const login = useCallback((email) => {
    // Mock authentication — generates a mock UUID for now
    // In production, this will be replaced with Supabase Auth session
    const mockId = `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    setUser({
      id: mockId, // Critical: This ID is passed to ProfileContext
      email,
      name: email.split('@')[0] || 'Candidate',
    });
  }, []);

  const logout = useCallback(() => setUser(null), []);

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
