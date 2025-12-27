import React, { createContext, useContext, useMemo, useState } from 'react';

type HostInboxState = {
  unreadCount: number;
  setUnreadCount: (n: number) => void;
  markAllRead: () => void;
  markReadOne: () => void;
};

const Ctx = createContext<HostInboxState | null>(null);

export function HostInboxProvider({ children }: { children: React.ReactNode }) {
  // MVP: start with unread messages so badge shows
  const [unreadCount, setUnreadCount] = useState<number>(3);

  const value = useMemo(
    () => ({
      unreadCount,
      setUnreadCount,
      markAllRead: () => setUnreadCount(0),
      markReadOne: () => setUnreadCount((c) => Math.max(0, c - 1)),
    }),
    [unreadCount]
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useHostInbox() {
  const v = useContext(Ctx);
  if (!v) throw new Error('useHostInbox must be used inside HostInboxProvider');
  return v;
}
