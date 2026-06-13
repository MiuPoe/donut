"use client";

import styles from "./FlavorChip.module.css";

interface FlavorChipProps {
  flavor: { id: string; flavor: string; color: string; emoji?: string };
  selected: boolean;
  onClick: () => void;
}

export function FlavorChip({ flavor, selected, onClick }: FlavorChipProps) {
  return (
    <button
      type="button"
      className={`${styles.chip} ${selected ? styles.selected : ""}`}
      onClick={onClick}
      style={{
        borderColor: selected ? flavor.color : "transparent",
        backgroundColor: selected ? `${flavor.color}20` : "#f3f4f6",
      }}
    >
      <span className={styles.emoji}>{flavor.emoji}</span>
      <span className={styles.name}>{flavor.flavor}</span>
    </button>
  );
}