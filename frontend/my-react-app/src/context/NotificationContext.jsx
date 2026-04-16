import { createContext, useContext, useState } from 'react';

const NotificationContext = createContext();

export const useNotification = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotification must be used within a NotificationProvider');
  }
  return context;
};

export const NotificationProvider = ({ children }) => {
  const [notification, setNotification] = useState({ type: '', message: '' });

  const showSuccess = (message) => {
    setNotification({ type: 'success', message });
  };

  const showError = (message) => {
    setNotification({ type: 'error', message });
  };

  const clearNotification = () => {
    setNotification({ type: '', message: '' });
  };

  return (
    <NotificationContext.Provider value={{ notification, showSuccess, showError, clearNotification }}>
      {children}
    </NotificationContext.Provider>
  );
};