"use client";

import { AlertTriangle } from "lucide-react";
import { StatusPill } from "@/components/atoms/StatusPill";
import { IngredientRow } from "@/components/molecules/IngredientRow";
import { Ingredient } from "@/types/inventory";
import styles from "./InventoryPanel.module.css";

interface InventoryPanelProps {
  ingredients: Ingredient[];
  onAlert?: () => void;
}

export function InventoryPanel({ ingredients, onAlert }: InventoryPanelProps) {
  const agotados = ingredients.filter((i) => i.status === "agotado").length;
  const bajos = ingredients.filter((i) => i.status === "bajo").length;
  const ok = ingredients.filter((i) => i.status === "ok").length;

  return (
    <aside className={styles.panel}>
      <header className={styles.header}>
        <h3 className={styles.title}>Inventario de Ingredientes</h3>
      </header>

      <div className={styles.statusRow}>
        <StatusPill count={agotados} label="AGOTADOS" variant="agotado" />
        <StatusPill count={bajos} label="STOCK BAJO" variant="bajo" />
        <StatusPill count={ok} label="OK" variant="ok" />
      </div>

      <div className={styles.list}>
        {ingredients.map((ing) => (
          <IngredientRow key={ing.id} ingredient={ing} />
        ))}
      </div>

      <button type="button" className={styles.alertBtn} onClick={onAlert}>
        <AlertTriangle size={16} />
        Alertar Reposición al Manager
      </button>
    </aside>
  );
}