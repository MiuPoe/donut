"use client";

import { X } from "lucide-react";
import { NotificationItem } from "@/components/molecules/NotificationItem";
import { AppNotification } from "@/types/notification";
import styles from "./NotificationDrawer.module.css";

interface NotificationDrawerProps {
  open: boolean;
  notifications: AppNotification[];
  onClose: () => void;
}

export function NotificationDrawer({
  open,
  notifications,
  onClose,
}: NotificationDrawerProps) {
  return (
    <>
      {open && <div className={styles.backdrop} onClick={onClose} />}
      <aside className={`${styles.drawer} ${open ? styles.open : ""}`}>
        <header className={styles.header}>
          <h3 className={styles.title}>Notificaciones</h3>
          <button
            type="button"
            className={styles.closeBtn}
            onClick={onClose}
            aria-label="Cerrar notificaciones"
          >
            <X size={18} />
          </button>
        </header>
        <div className={styles.list}>
          {notifications.map((n) => (
            <NotificationItem key={n.id} notification={n} />
          ))}
        </div>
      </aside>
    </>
  );
}