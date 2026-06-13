"use client";

import { useEffect } from "react";
import { CheckCircle2, AlertTriangle, Info, X } from "lucide-react";
import styles from "./Toast.module.css";

type ToastVariant = "success" | "warning" | "info";

interface ToastProps {
  open: boolean;
  title: string;
  subtitle?: string;
  variant?: ToastVariant;
  onClose: () => void;
  duration?: number;
}

const ICONS = {
  success: CheckCircle2,
  warning: AlertTriangle,
  info: Info,
};

export function Toast({
  open,
  title,
  subtitle,
  variant = "success",
  onClose,
  duration = 3500,
}: ToastProps) {
  useEffect(() => {
    if (!open) return;
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [open, duration, onClose]);

  if (!open) return null;

  const Icon = ICONS[variant];

  return (
    <div className={`${styles.toast} ${styles[variant]}`} role="status">
      <div className={styles.iconWrap}>
        <Icon size={20} />
      </div>
      <div className={styles.body}>
        <span className={styles.title}>{title}</span>
        {subtitle && <span className={styles.subtitle}>{subtitle}</span>}
      </div>
      <button
        type="button"
        className={styles.close}
        onClick={onClose}
        aria-label="Cerrar"
      >
        <X size={14} />
      </button>
      <div className={styles.progress} style={{ animationDuration: `${duration}ms` }} />
    </div>
  );
}