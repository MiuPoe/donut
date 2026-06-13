"use client";

import { MapPin, Check } from "lucide-react";
import { DeliveryBadge } from "@/components/atoms/DeliveryBadge";
import { Delivery } from "@/types/delivery";
import styles from "./DeliveryCard.module.css";

interface DeliveryCardProps {
  delivery: Delivery;
  onClick?: () => void;
}

export function DeliveryCard({ delivery, onClick }: DeliveryCardProps) {
  const isDelivered = delivery.status === "entregado";

  return (
    <article className={styles.card} onClick={onClick}>
      <div className={isDelivered ? styles.numberCircleDone : styles.numberCircle}>
        {isDelivered ? <Check size={14} /> : delivery.order}
      </div>
      <div className={styles.body}>
        <header className={styles.header}>
          <span className={styles.id}>#{delivery.id}</span>
          <DeliveryBadge variant={delivery.type} />
          {isDelivered ? (
            <DeliveryBadge variant="entregado" />
          ) : delivery.payment === "prepagado" ? (
            <DeliveryBadge variant="prepagado" />
          ) : (
            <DeliveryBadge variant="cobrar" label={`Cobrar Bs. ${delivery.amount}`} />
          )}
        </header>
        <h4 className={styles.clientName}>{delivery.clientName}</h4>
        <div className={styles.address}>
          <MapPin size={12} />
          <span>{delivery.address}, {delivery.district}</span>
        </div>
      </div>
    </article>
  );
}