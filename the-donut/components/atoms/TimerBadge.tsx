import styles from "./TimerBadge.module.css";

interface TimerBadgeProps {
  minutes: number;
  variant?: "pendiente" | "preparacion" | "completado";
}

export function TimerBadge({ minutes, variant = "pendiente" }: TimerBadgeProps) {
  if (variant === "completado") {
    return <span className={styles.check}>✓</span>;
  }
  return <span className={`${styles.badge} ${styles[variant]}`}>{minutes} min</span>;
}