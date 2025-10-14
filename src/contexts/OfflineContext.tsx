import React, { createContext, useState, useContext, useEffect, ReactNode } from 'react';

interface OfflineData {
  projects: any[];
  reports: any[];
  lastSyncTime: Date | null;
}

interface OfflineContextType {
  isOffline: boolean;
  offlineData: OfflineData;
  syncData: () => Promise<void>;
  saveOfflineData: (key: string, data: any) => void;
  getOfflineData: (key: string) => any;
  clearOfflineData: () => void;
}

const OfflineContext = createContext<OfflineContextType | undefined>(undefined);

export const useOffline = () => {
  const context = useContext(OfflineContext);
  if (!context) {
    throw new Error('useOffline must be used within an OfflineProvider');
  }
  return context;
};

interface OfflineProviderProps {
  children: ReactNode;
}

export const OfflineProvider: React.FC<OfflineProviderProps> = ({ children }) => {
  const [isOffline, setIsOffline] = useState(!navigator.onLine);
  const [offlineData, setOfflineData] = useState<OfflineData>({
    projects: [],
    reports: [],
    lastSyncTime: null
  });

  useEffect(() => {
    const handleOffline = () => setIsOffline(true);
    const handleOnline = () => {
      setIsOffline(false);
      syncData(); // Auto-sync when coming back online
    };

    window.addEventListener('offline', handleOffline);
    window.addEventListener('online', handleOnline);

    // Load offline data from localStorage
    const storedData = localStorage.getItem('offlineData');
    if (storedData) {
      setOfflineData(JSON.parse(storedData));
    }

    // Register service worker for offline functionality
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/service-worker.js')
        .then(registration => console.log('Service Worker registered'))
        .catch(error => console.error('Service Worker registration failed:', error));
    }

    return () => {
      window.removeEventListener('offline', handleOffline);
      window.removeEventListener('online', handleOnline);
    };
  }, []);

  const syncData = async () => {
    if (!navigator.onLine) {
      console.log('Cannot sync - device is offline');
      return;
    }

    try {
      // In production, this would sync with the backend API
      console.log('Syncing data with server...');
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const updatedData: OfflineData = {
        ...offlineData,
        lastSyncTime: new Date()
      };
      
      setOfflineData(updatedData);
      localStorage.setItem('offlineData', JSON.stringify(updatedData));
      
      console.log('Data sync completed successfully');
    } catch (error) {
      console.error('Data sync failed:', error);
    }
  };

  const saveOfflineData = (key: string, data: any) => {
    const updatedData = {
      ...offlineData,
      [key]: data
    };
    setOfflineData(updatedData);
    localStorage.setItem('offlineData', JSON.stringify(updatedData));
  };

  const getOfflineData = (key: string) => {
    const data = localStorage.getItem(`offline_${key}`);
    return data ? JSON.parse(data) : null;
  };

  const clearOfflineData = () => {
    localStorage.removeItem('offlineData');
    setOfflineData({
      projects: [],
      reports: [],
      lastSyncTime: null
    });
  };

  return (
    <OfflineContext.Provider 
      value={{ 
        isOffline, 
        offlineData, 
        syncData, 
        saveOfflineData, 
        getOfflineData,
        clearOfflineData 
      }}
    >
      {children}
    </OfflineContext.Provider>
  );
};