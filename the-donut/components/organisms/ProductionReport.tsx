import { DONUT_FLAVORS } from "@/types/donut";
import { FlavorReportCard } from "@/components/molecules/FlavorReportCard";
import styles from "./ProductionReport.module.css";

interface ProductionReportProps {
  production: Record<string, number>;
  total: number;
}

export function ProductionReport({ production, total }: ProductionReportProps) {
  return (
    <section className={styles.container}>
      <div className={styles.headerRow}>
        <div>
          <h2 className={styles.title}>Donas Preparadas Hoy</h2>
          <p className={styles.subtitle}>
            Producción por sabor en el turno actual
          </p>
        </div>
        <div className={styles.totalBadge}>
          <span className={styles.totalLabel}>Total</span>
          <span className={styles.totalNumber}>{total}</span>
        </div>
      </div>

      <div className={styles.grid}>
        {DONUT_FLAVORS.map((f) => (
          <FlavorReportCard
            key={f.id}
            flavor={f}
            count={production[f.id] || 0}
          />
        ))}
      </div>
    </section>
  );
}