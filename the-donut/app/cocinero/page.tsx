"use client";

import { useState } from "react";
import { CocineroHeader } from "@/components/organisms/CocineroHeader";
import { AddProductionPopover } from "@/components/organisms/AddProductionPopover";
import { ProductionReport } from "@/components/organisms/ProductionReport";
import { KanbanBoard } from "@/components/organisms/KanbanBoard";
import { InventoryPanel } from "@/components/organisms/InventoryPanel";
import { NotificationDrawer } from "@/components/organisms/NotificationDrawer";
import { Toast } from "@/components/organisms/Toast";
import { Order } from "@/types/order";
import { Ingredient } from "@/types/inventory";
import { AppNotification } from "@/types/notification";
import styles from "./cocinero.module.css";

const INITIAL_ORDERS: Order[] = [
  { id: "1047", clientName: "Empresa Copabacana", createdAt: "10:05 AM", waitMinutes: 8, status: "pendiente", isSpecial: true,
    items: [{ flavorName: "Chocolate Glaze", quantity: 12 }, { flavorName: "Fresa Pink", quantity: 5 }, { flavorName: "Vainilla", quantity: 6 }] },
  { id: "1048", clientName: "Rosa Flores", createdAt: "10:18 AM", waitMinutes: 21, status: "pendiente", isSpecial: false,
    items: [{ flavorName: "Original", quantity: 2 }, { flavorName: "Arcoíris", quantity: 2 }] },
  { id: "1044", clientName: "Jorge Mamani", createdAt: "09:48 AM", waitMinutes: 3, status: "preparacion", isSpecial: false,
    items: [{ flavorName: "Fresa Pink", quantity: 4 }, { flavorName: "Moca", quantity: 2 }] },
  { id: "1045", clientName: "Familia Quispe", createdAt: "09:52 AM", waitMinutes: 7, status: "preparacion", isSpecial: true,
    items: [{ flavorName: "Arcoíris Premium", quantity: 8 }, { flavorName: "Vainilla", quantity: 3 }] },
  { id: "1041", clientName: "María López", createdAt: "09:20 AM", waitMinutes: 0, status: "completado", isSpecial: false,
    items: [{ flavorName: "Chocolate", quantity: 3 }, { flavorName: "Fresa", quantity: 1 }] },
  { id: "1042", clientName: "Hotel Presidente", createdAt: "09:30 AM", waitMinutes: 0, status: "completado", isSpecial: true,
    items: [{ flavorName: "Surtidos VIP", quantity: 18 }, { flavorName: "Personalizados", quantity: 6 }] },
];

const INITIAL_INVENTORY: Ingredient[] = [
  { id: "harina", name: "Harina de trigo", amount: 12, unit: "kg", status: "ok" },
  { id: "azucar", name: "Azúcar glasé", amount: 3, unit: "kg", status: "bajo" },
  { id: "cacao", name: "Cacao en polvo", amount: 0, unit: "kg", status: "agotado" },
  { id: "levadura", name: "Levadura seca", amount: 500, unit: "g", status: "bajo" },
  { id: "vainilla", name: "Esencia de vainilla", amount: 0, unit: "ml", status: "agotado" },
  { id: "mantequilla", name: "Mantequilla", amount: 8, unit: "kg", status: "ok" },
  { id: "colorantes", name: "Colorantes food-grade", amount: 15, unit: "frascos", status: "ok" },
  { id: "cajas", name: "Cajas (12 unid)", amount: 4, unit: "cajas", status: "bajo" },
  { id: "sprinkles", name: "Sprinkles arcoíris", amount: 0, unit: "g", status: "agotado" },
];

const NOTIFICATIONS: AppNotification[] = [
  { id: "n1", variant: "new-order", title: "Nuevo pedido recibido #1051", subtitle: "Hace 2 minutos" },
  { id: "n2", variant: "low-stock", title: "Stock bajo: harina", subtitle: "Prioridad: Media", badge: "BAJO" },
  { id: "n3", variant: "order-done", title: "Pedido #1047 marcado como listo", subtitle: "Hace 15 minutos" },
  { id: "n4", variant: "out-of-stock", title: "Faltan cajas para empaque", subtitle: "Requiere acción inmediata", badge: "AGOTADO" },
];

export default function CocineroPage() {
  const [production, setProduction] = useState<Record<string, number>>({
    chocolate: 22, "fresa-pink": 18, vainilla: 15, arcoiris: 12, moca: 10, limon: 10,
  });
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [isPopoverOpen, setIsPopoverOpen] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [toast, setToast] = useState({ open: false, title: "", subtitle: "" });

  const totalDonuts = Object.values(production).reduce((s, n) => s + n, 0);

  const handleAdd = (flavorId: string, quantity: number) => {
    setProduction((prev) => ({ ...prev, [flavorId]: (prev[flavorId] || 0) + quantity }));
    setIsPopoverOpen(false);
    setToast({
      open: true,
      title: `+${quantity} dona${quantity > 1 ? "s" : ""} agregada${quantity > 1 ? "s" : ""}`,
      subtitle: `Producción registrada en el turno actual.`,
    });
  };

  const handleAdvance = (id: string) => {
    setOrders((prev) =>
      prev.map((o) => {
        if (o.id !== id) return o;
        if (o.status === "pendiente") return { ...o, status: "preparacion", waitMinutes: 1 };
        if (o.status === "preparacion") return { ...o, status: "completado", waitMinutes: 0 };
        return o;
      })
    );
  };

  return (
    <main className={styles.page}>
      <CocineroHeader
        donutCount={totalDonuts}
        onIncrement={() => setIsPopoverOpen(true)}
        notificationCount={NOTIFICATIONS.length}
        onBellClick={() => setIsDrawerOpen(true)}
      />

      <section className={styles.body}>
        <ProductionReport production={production} total={totalDonuts} />
        <div className={styles.grid}>
          <div className={styles.kanbanWrap}>
            <KanbanBoard orders={orders} onAdvance={handleAdvance} />
          </div>
          <InventoryPanel
            ingredients={INITIAL_INVENTORY}
            onAlert={() =>
              setToast({
                open: true,
                title: "Reposición solicitada",
                subtitle: "Se notificó al manager sobre los ingredientes faltantes.",
              })
            }
          />
        </div>
      </section>

      {isPopoverOpen && (
        <AddProductionPopover onAdd={handleAdd} onClose={() => setIsPopoverOpen(false)} />
      )}

      <NotificationDrawer
        open={isDrawerOpen}
        notifications={NOTIFICATIONS}
        onClose={() => setIsDrawerOpen(false)}
      />

      <Toast
        open={toast.open}
        title={toast.title}
        subtitle={toast.subtitle}
        variant="info"
        onClose={() => setToast((t) => ({ ...t, open: false }))}
      />
    </main>
  );
}