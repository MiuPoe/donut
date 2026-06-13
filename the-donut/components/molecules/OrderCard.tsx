"use client";

import { TimerBadge } from "@/components/atoms/TimerBadge";
import { StatusButton } from "@/components/atoms/StatusButton";
import { SpecialTag } from "@/components/atoms/SpecialTag";
import { Order } from "@/types/order";
import styles from "./OrderCard.module.css";

interface OrderCardProps {
  order: Order;
  onAdvance?: (id: string) => void;
}

const SIDE_COLORS = {
  pendiente: "#f97316",
  preparacion: "#4f9ee8",
  completado: "#22c55e",
};

export function OrderCard({ order, onAdvance }: OrderCardProps) {
  return (
    <article className={styles.card}>
      <div
        className={styles.side}
        style={{ backgroundColor: SIDE_COLORS[order.status] }}
      />
      <div className={styles.body}>
        <header className={styles.header}>
          <span className={styles.id}>#{order.id}</span>
          <TimerBadge minutes={order.waitMinutes} variant={order.status} />
        </header>

        <div className={styles.client}>
          <span className={styles.clientName}>{order.clientName}</span>
          <span className={styles.time}>{order.createdAt}</span>
        </div>

        {order.isSpecial && <SpecialTag />}

        <ul className={styles.items}>
          {order.items.map((it, i) => (
            <li key={i}>x{it.quantity} {it.flavorName}</li>
          ))}
        </ul>

        <StatusButton
          status={order.status}
          onClick={() => onAdvance?.(order.id)}
        />
      </div>
    </article>
  );
}