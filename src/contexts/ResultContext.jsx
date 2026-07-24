import { createContext, useContext, useState } from 'react';

const ResultContext = createContext(null);

export function ResultProvider({ children }) {
  const [result, setResult] = useState(null);
  return <ResultContext.Provider value={{ result, setResult }}>{children}</ResultContext.Provider>;
}

export function useResult() {
  const ctx = useContext(ResultContext);
  if (!ctx) throw new Error('useResult must be used within ResultProvider');
  return ctx;
}
