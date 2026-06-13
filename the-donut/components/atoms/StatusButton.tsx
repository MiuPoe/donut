"use client";

import styles from "./StatusButton.module.css";
import { OrderStatus } from "@/types/order";

interface StatusButtonProps {
  status: OrderStatus;
  onClick?: () => void;
}

const LABELS: Record<OrderStatus, string> = {
  pendiente: "In Prep",
  preparacion: "Ready",
  completado: "Completed",
};

export function StatusButton({ status, onClick }: StatusButtonProps) {
  return (
    <button
      type="button"
      className={`${styles.button} ${styles[status]}`}
      onClick={onClick}
      disabled={status === "completado"}
    >
      {LABELS[status]}
    </button>
  );
}