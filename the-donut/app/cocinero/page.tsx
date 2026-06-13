"use client";

import { useState } from "react";
import { CocineroHeader } from "@/components/organisms/CocineroHeader";
import { AddProductionPopover } from "@/components/organisms/AddProductionPopover";
import { ProductionReport } from "@/components/organisms/ProductionReport";
import styles from "./cocinero.module.css";

export default function CocineroPage() {
  const [production, setProduction] = useState<Record<string, number>>({
    chocolate: 22,
    "fresa-pink": 18,
    vainilla: 15,
    arcoiris: 12,
    moca: 10,
    limon: 10,
  });

  const [isPopoverOpen, setIsPopoverOpen] = useState(false);

  const total = Object.values(production).reduce((sum, n) => sum + n, 0);

  const handleAdd = (flavorId: string, quantity: number) => {
    setProduction((prev) => ({
      ...prev,
      [flavorId]: (prev[flavorId] || 0) + quantity,
    }));
    setIsPopoverOpen(false);
  };

  return (
    <main className={styles.page}>
      <CocineroHeader
        donutCount={total}
        onIncrement={() => setIsPopoverOpen(true)}
      />

      <section className={styles.body}>
        <ProductionReport production={production} total={total} />
      </section>

      {isPopoverOpen && (
        <AddProductionPopover
          onAdd={handleAdd}
          onClose={() => setIsPopoverOpen(false)}
        />
      )}
    </main>
  );
}