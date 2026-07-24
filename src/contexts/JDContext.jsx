import { createContext, useContext, useState } from 'react';

const JDContext = createContext(null);

export function JDProvider({ children }) {
  const [jd, setJD] = useState(null);
  return <JDContext.Provider value={{ jd, setJD }}>{children}</JDContext.Provider>;
}

export function useJD() {
  const ctx = useContext(JDContext);
  if (!ctx) throw new Error('useJD must be used within JDProvider');
  return ctx;
}
