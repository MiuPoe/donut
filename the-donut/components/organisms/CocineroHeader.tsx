"use client";

import { Bell, User } from "lucide-react";
import { Logo } from "@/components/molecules/Logo";
import { ProductionCounter } from "@/components/molecules/ProductionCounter";
import { TurnoBadge } from "@/components/molecules/TurnoBadge";
import styles from "./CocineroHeader.module.css";

interface CocineroHeaderProps {
  donutCount: number;
  onIncrement?: () => void;
  notificationCount?: number;
  onBellClick?: () => void;
}

export function CocineroHeader({
  donutCount,
  onIncrement,
  notificationCount = 3,
  onBellClick,
}: CocineroHeaderProps) {
  return (
    <header className={styles.header}>
      <div className={styles.left}>
        <Logo theme="light" />
        <span className={styles.divider} />
        <span className={styles.title}>Panel del Cocinero</span>
      </div>

      <div className={styles.right}>
        <ProductionCounter count={donutCount} onIncrement={onIncrement} />
        <TurnoBadge start="08:00" end="16:00" />

        <button
          className={styles.bellButton}
          onClick={onBellClick}
          aria-label="Notificaciones"
        >
          <Bell className={styles.bellIcon} />
          {notificationCount > 0 && (
            <span className={styles.bellBadge}>{notificationCount}</span>
          )}
        </button>

        <button className={styles.avatar} aria-label="Perfil">
          <User className={styles.avatarIcon} />
        </button>
      </div>
    </header>
  );
}