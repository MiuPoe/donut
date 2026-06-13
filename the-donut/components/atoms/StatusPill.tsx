import styles from "./StatusPill.module.css";

interface StatusPillProps {
  count: number;
  label: string;
  variant: "agotado" | "bajo" | "ok";
}

export function StatusPill({ count, label, variant }: StatusPillProps) {
  return (
    <div className={`${styles.pill} ${styles[variant]}`}>
      <div className={styles.count}>{count}</div>
      <div className={styles.label}>{label}</div>
    </div>
  );
}