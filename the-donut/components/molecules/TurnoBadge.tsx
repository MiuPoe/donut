import styles from "./TurnoBadge.module.css";

interface TurnoBadgeProps {
  start: string;
  end: string;
}

export function TurnoBadge({ start, end }: TurnoBadgeProps) {
  return (
    <div className={styles.turno}>
      <span className={styles.label}>TURNO ACTUAL</span>
      <span className={styles.time}>
        {start} - {end}
      </span>
    </div>
  );
}