"use client";

import { DeliveryCard } from "@/components/molecules/DeliveryCard";
import { Delivery } from "@/types/delivery";
import styles from "./DeliveryQueue.module.css";

interface DeliveryQueueProps {
  deliveries: Delivery[];
}

export function DeliveryQueue({ deliveries }: DeliveryQueueProps) {
  const pending = deliveries.filter((d) => d.status === "pendiente");

  return (
    <section className={styles.queue}>
      <header className={styles.header}>
        <h3 className={styles.title}>Cola de Entregas</h3>
        <span className={styles.count}>{pending.length} pendientes</span>
      </header>
      <div className={styles.list}>
        {pending.map((d) => (
          <DeliveryCard key={d.id} delivery={d} />
        ))}
        {pending.length === 0 && (
          <p className={styles.empty}>No hay entregas pendientes.</p>
        )}
      </div>
    </section>
  );
}