import React, { createContext, useContext, useState, useEffect } from 'react';
import { getCustomApiKey, setCustomApiKey, removeCustomApiKey, testGeminiApiKey } from '../utils/apiClient';

interface ApiKeyContextType {
  apiKey: string;
  hasCustomKey: boolean;
  isModalOpen: boolean;
  openModal: () => void;
  closeModal: () => void;
  saveKey: (key: string) => void;
  clearKey: () => void;
  testKey: (keyToTest: string) => Promise<{ success: boolean; message: string }>;
}

const ApiKeyContext = createContext<ApiKeyContextType | undefined>(undefined);

export const ApiKeyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [apiKey, setApiKeyState] = useState<string>(() => getCustomApiKey());
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  useEffect(() => {
    setApiKeyState(getCustomApiKey());
  }, []);

  const saveKey = (newKey: string) => {
    const trimmed = newKey.trim();
    setCustomApiKey(trimmed);
    setApiKeyState(trimmed);
  };

  const clearKey = () => {
    removeCustomApiKey();
    setApiKeyState('');
  };

  const testKey = async (keyToTest: string) => {
    return testGeminiApiKey(keyToTest);
  };

  const value = {
    apiKey,
    hasCustomKey: Boolean(apiKey && apiKey.length > 5),
    isModalOpen,
    openModal: () => setIsModalOpen(true),
    closeModal: () => setIsModalOpen(false),
    saveKey,
    clearKey,
    testKey,
  };

  return (
    <ApiKeyContext.Provider value={value}>
      {children}
    </ApiKeyContext.Provider>
  );
};

export const useApiKey = (): ApiKeyContextType => {
  const context = useContext(ApiKeyContext);
  if (!context) {
    throw new Error('useApiKey must be used within an ApiKeyProvider');
  }
  return context;
};
