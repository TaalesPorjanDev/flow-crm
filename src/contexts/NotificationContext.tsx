import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { CheckCircle2, Trash2, X } from 'lucide-react';
import styles from './NotificationContext.module.css';

type NotificationVariant = 'success' | 'destructive';

interface NotificationContextData {
  showNotification: (message: string, variant?: NotificationVariant) => void;
}

interface Notification {
  id: number;
  message: string;
  variant: NotificationVariant;
}

const NotificationContext = createContext<NotificationContextData | null>(null);

export function NotificationProvider({ children }: { children: ReactNode }) {
  const [notification, setNotification] = useState<Notification | null>(null);
  const nextId = useRef(0);

  const showNotification = useCallback((
    message: string,
    variant: NotificationVariant = 'success',
  ) => {
    nextId.current += 1;
    setNotification({ id: nextId.current, message, variant });
  }, []);

  useEffect(() => {
    if (!notification) {
      return;
    }

    const timeoutId = window.setTimeout(() => setNotification(null), 4000);
    return () => window.clearTimeout(timeoutId);
  }, [notification]);

  return (
    <NotificationContext.Provider value={{ showNotification }}>
      {children}
      <div className={styles.viewport}>
        {notification && (
          <div
            key={notification.id}
            className={`${styles.toast} ${
              notification.variant === 'destructive'
                ? styles.toastDestructive
                : styles.toastSuccess
            }`}
            role="status"
          >
            {notification.variant === 'destructive' ? (
              <Trash2
                className={`${styles.icon} ${styles.iconDestructive}`}
                size={22}
                aria-hidden="true"
              />
            ) : (
              <CheckCircle2
                className={`${styles.icon} ${styles.iconSuccess}`}
                size={22}
                aria-hidden="true"
              />
            )}
            <p className={styles.message}>{notification.message}</p>
            <button
              type="button"
              className={styles.dismiss}
              onClick={() => setNotification(null)}
              aria-label="Fechar notificação"
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </NotificationContext.Provider>
  );
}

export function useNotification() {
  const context = useContext(NotificationContext);

  if (!context) {
    throw new Error('useNotification deve ser utilizado dentro de um NotificationProvider');
  }

  return context;
}
