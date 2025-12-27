import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { UserRole } from '@/types/models';
import { clearRole, getName, getRole, setName as storeName, setRole as storeRole } from './storage';

type AuthState = {
  isReady: boolean;
  role: UserRole | null;
  displayName: string;
  setRole: (role: UserRole) => Promise<void>;
  setDisplayName: (name: string) => Promise<void>;
  signOut: () => Promise<void>;
};

const Ctx = createContext<AuthState | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isReady, setReady] = useState(false);
  const [role, setRoleState] = useState<UserRole | null>(null);
  const [displayName, setDisplayNameState] = useState('Rajesh'); // default for testing

  useEffect(() => {
    (async () => {
      const savedRole = await getRole();
      const savedName = await getName();
      if (savedRole === 'HOST' || savedRole === 'RIDER') setRoleState(savedRole);
      if (savedName) setDisplayNameState(savedName);
      setReady(true);
    })();
  }, []);

  const value = useMemo<AuthState>(() => ({
    isReady,
    role,
    displayName,
    setRole: async (r) => {
      await storeRole(r);
      setRoleState(r);
    },
    setDisplayName: async (n) => {
      await storeName(n);
      setDisplayNameState(n);
    },
    signOut: async () => {
      await clearRole();
      setRoleState(null);
    },
  }), [isReady, role, displayName]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAuth() {
  const v = useContext(Ctx);
  if (!v) throw new Error('useAuth must be used inside AuthProvider');
  return v;
}
