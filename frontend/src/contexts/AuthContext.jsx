import { createContext, useContext, useState, useCallback } from 'react';
import { DEMO_USERS } from '../data/mockData';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('wms_user');
    return saved ? JSON.parse(saved) : null;
  });

  const login = useCallback(async (worker_id, password) => {
    // Demo mode — match against mock users
    const found = DEMO_USERS.find(
      u => u.worker_id === worker_id && u.password === password
    );
    if (!found) throw new Error('Invalid credentials');

    const userData = {
      id: found.worker_id,
      worker_id: found.worker_id,
      full_name: found.name,
      role: found.role,
      branch_id: found.branch_id,
      branch_name: found.branch_name,
    };
    setUser(userData);
    localStorage.setItem('wms_user', JSON.stringify(userData));
    return userData;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem('wms_user');
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
};
