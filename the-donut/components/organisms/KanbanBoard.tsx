"use client";

import { KanbanColumn } from "./KanbanColumn";
import { Order } from "@/types/order";
import styles from "./KanbanBoard.module.css";

interface KanbanBoardProps {
  orders: Order[];
  onAdvance: (id: string) => void;
}

export function KanbanBoard({ orders, onAdvance }: KanbanBoardProps) {
  return (
    <div className={styles.board}>
      <KanbanColumn
        title="Pedidos Pendientes"
        status="pendiente"
        orders={orders.filter((o) => o.status === "pendiente")}
        onAdvance={onAdvance}
      />
      <KanbanColumn
        title="En Preparación"
        status="preparacion"
        orders={orders.filter((o) => o.status === "preparacion")}
        onAdvance={onAdvance}
      />
      <KanbanColumn
        title="Listos / Completados"
        status="completado"
        orders={orders.filter((o) => o.status === "completado")}
        onAdvance={onAdvance}
      />
    </div>
  );
}