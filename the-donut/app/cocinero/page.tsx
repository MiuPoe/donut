"use client";

import { useState } from "react";
import { CocineroHeader } from "@/components/organisms/CocineroHeader";
import styles from "./cocinero.module.css";

export default function CocineroPage() {
  const [donutCount, setDonutCount] = useState(87);

  return (
    <main className={styles.page}>
      <CocineroHeader
        donutCount={donutCount}
        onIncrement={() => setDonutCount((c) => c + 1)}
      />

      <section className={styles.body}>
        <h2 className={styles.bodyTitle}>Dashboard del Cocinero</h2>
        <p className={styles.bodyText}>
          El kanban de pedidos y el panel de inventario se construyen en la
          siguiente fase. Por ahora puedes hacer clic en{" "}
          <strong>Donuts Preparados Hoy</strong> para incrementar el contador.
        </p>
      </section>
    </main>
  );
}