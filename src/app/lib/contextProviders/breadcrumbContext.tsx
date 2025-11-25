'use client'
import { createContext, useContext, useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

interface BreadcrumbContextType {
  history: string[];
  truncateHistory: (index: number) => void;
}

const BreadcrumbContext = createContext<BreadcrumbContextType>({
  history: [],
  truncateHistory: () => {},
});

export const useBreadcrumbs = () => useContext(BreadcrumbContext);

const STORAGE_KEY = 'breadcrumbHistory';

export const BreadcrumbProvider = ({ children }: { children: React.ReactNode }) => {
  const pathname = usePathname();
  const [history, setHistory] = useState<string[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          setHistory(parsed);
        }
      } catch (err) {
        console.error("Failed to parse breadcrumb history from localStorage:", err);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
  }, [history]);


  useEffect(() => {
    setHistory(prev => {
      if (prev[prev.length - 1] !== pathname) {
        if (prev[0]?.split('/')[1] !== pathname?.split('/')[1]) {
            var newHistory = [pathname] 
        } 
        else {
            var newHistory = [...prev, pathname];
        }
        localStorage.setItem(STORAGE_KEY, JSON.stringify(newHistory));
        return newHistory;
      }
      return prev;
    });
  }, [pathname]);

  const truncateHistory = (index: number) => {
    const newHistory = history.slice(0, index + 1);
    setHistory(newHistory);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newHistory));
  };

  return (
    <BreadcrumbContext.Provider value={{ history, truncateHistory }}>
      {children}
    </BreadcrumbContext.Provider>
  );
};
