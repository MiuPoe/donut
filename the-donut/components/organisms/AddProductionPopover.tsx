"use client";

import { useState } from "react";
import { X, Minus, Plus, Check } from "lucide-react";
import { DONUT_FLAVORS } from "@/types/donut";
import { FlavorChip } from "@/components/molecules/FlavorChip";
import styles from "./AddProductionPopover.module.css";

interface AddProductionPopoverProps {
  onAdd: (flavorId: string, quantity: number) => void;
  onClose: () => void;
}

export function AddProductionPopover({
  onAdd,
  onClose,
}: AddProductionPopoverProps) {
  const [selectedFlavor, setSelectedFlavor] = useState<string>("");
  const [quantity, setQuantity] = useState(1);

  const canSubmit = selectedFlavor !== "" && quantity > 0;

  const handleSubmit = () => {
    if (canSubmit) {
      onAdd(selectedFlavor, quantity);
      setSelectedFlavor("");
      setQuantity(1);
    }
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <header className={styles.header}>
          <div>
            <h3 className={styles.title}>Agregar Donas Producidas</h3>
            <p className={styles.subtitle}>Selecciona el sabor y la cantidad</p>
          </div>
          <button
            type="button"
            className={styles.closeBtn}
            onClick={onClose}
            aria-label="Cerrar"
          >
            <X size={18} />
          </button>
        </header>

        <div className={styles.body}>
          <label className={styles.label}>Sabor</label>
          <div className={styles.flavorGrid}>
            {DONUT_FLAVORS.map((f) => (
              <FlavorChip
                key={f.id}
                flavor={f}
                selected={selectedFlavor === f.id}
                onClick={() => setSelectedFlavor(f.id)}
              />
            ))}
          </div>

          <label className={styles.label}>Cantidad</label>
          <div className={styles.quantityRow}>
            <button
              type="button"
              className={styles.qtyBtn}
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              aria-label="Restar"
            >
              <Minus size={16} />
            </button>
            <input
              type="number"
              className={styles.qtyInput}
              value={quantity}
              onChange={(e) =>
                setQuantity(Math.max(1, parseInt(e.target.value) || 1))
              }
              min={1}
            />
            <button
              type="button"
              className={styles.qtyBtn}
              onClick={() => setQuantity((q) => q + 1)}
              aria-label="Sumar"
            >
              <Plus size={16} />
            </button>
          </div>
        </div>

        <footer className={styles.footer}>
          <button
            type="button"
            className={styles.cancelBtn}
            onClick={onClose}
          >
            Cancelar
          </button>
          <button
            type="button"
            className={styles.addBtn}
            onClick={handleSubmit}
            disabled={!canSubmit}
          >
            <Check size={16} />
            Agregar {quantity > 1 ? `${quantity} donas` : "dona"}
          </button>
        </footer>
      </div>
    </div>
  );
}