import styles from "./FlavorReportCard.module.css";

interface FlavorReportCardProps {
  flavor: { id: string; flavor: string; color: string; emoji?: string };
  count: number;
}

export function FlavorReportCard({ flavor, count }: FlavorReportCardProps) {
  return (
    <div className={styles.card}>
      <div
        className={styles.iconBox}
        style={{ backgroundColor: `${flavor.color}20` }}
      >
        <span className={styles.emoji}>{flavor.emoji}</span>
      </div>
      <div className={styles.info}>
        <span className={styles.name}>{flavor.flavor}</span>
        <span className={styles.count}>{count}</span>
      </div>
      <div
        className={styles.bar}
        style={{ backgroundColor: flavor.color }}
        aria-hidden
      />
    </div>
  );
}