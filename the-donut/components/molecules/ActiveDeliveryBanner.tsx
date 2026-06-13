"use client";

import { MapPin, Check } from "lucide-react";
import { Delivery } from "@/types/delivery";
import styles from "./ActiveDeliveryBanner.module.css";

interface ActiveDeliveryBannerProps {
  delivery: Delivery | null;
  onMarkDelivered?: () => void;
}

export function ActiveDeliveryBanner({ delivery, onMarkDelivered }: ActiveDeliveryBannerProps) {
  if (!delivery) {
    return (
      <div className={styles.banner}>
        <div className={styles.empty}>
          <Check size={24} className={styles.emptyIcon} />
          <span>¡Terminaste todas las entregas del día!</span>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.banner}>
      <div className={styles.info}>
        <div className={styles.iconBox}>
          <MapPin size={20} />
        </div>
        <div className={styles.text}>
          <span className={styles.label}>Entrega activa</span>
          <span className={styles.name}>{delivery.clientName} · {delivery.address}</span>
        </div>
      </div>
      <button className={styles.button} onClick={onMarkDelivered}>
        <Check size={18} />
        Marcar como Entregado
      </button>
    </div>
  );
}