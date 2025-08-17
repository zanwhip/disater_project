import { createContext, useContext } from 'react';
import { toast } from 'react-toastify';

const NotificationContext = createContext({
  notifySuccess: (message: string) => {},
  notifyError: (message: string) => {},
});

export const NotificationProvider = ({ children }: { children: React.ReactNode }) => {
  const notifySuccess = (message: string) => toast.success(message);
  const notifyError = (message: string) => toast.error(message);

  return (
    <NotificationContext.Provider value={{ notifySuccess, notifyError }}>
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotification = () => useContext(NotificationContext);