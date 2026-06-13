"use client";

import { OrderCard } from "@/components/molecules/OrderCard";
import { Order, OrderStatus } from "@/types/order";
import styles from "./KanbanColumn.module.css";

interface KanbanColumnProps {
  title: string;
  status: OrderStatus;
  orders: Order[];
  onAdvance: (id: string) => void;
}

const DOT_COLOR = {
  pendiente: "#f97316",
  preparacion: "#4f9ee8",
  completado: "#22c55e",
};

export function KanbanColumn({ title, status, orders, onAdvance }: KanbanColumnProps) {
  return (
    <div className={styles.column}>
      <header className={styles.header}>
        <div className={styles.titleWrap}>
          <span
            className={styles.dot}
            style={{ backgroundColor: DOT_COLOR[status] }}
          />
          <h3 className={styles.title}>{title}</h3>
        </div>
        <span className={styles.count}>{orders.length}</span>
      </header>
      <div className={styles.cards}>
        {orders.map((o) => (
          <OrderCard key={o.id} order={o} onAdvance={onAdvance} />
        ))}
      </div>
    </div>
  );
}