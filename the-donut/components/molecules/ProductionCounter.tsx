"use client";

import { Plus } from "lucide-react";
import styles from "./ProductionCounter.module.css";

interface ProductionCounterProps {
  count: number;
  onIncrement?: () => void;
}

export function ProductionCounter({ count, onIncrement }: ProductionCounterProps) {
  return (
    <button
      type="button"
      className={styles.counter}
      onClick={onIncrement}
      aria-label="Agregar dona producida"
    >
      <span className={styles.label}>Donuts Preparados Hoy</span>
      <span className={styles.bubble}>
        <span className={styles.number}>{count}</span>
        <Plus className={styles.plusIcon} />
      </span>
    </button>
  );
}