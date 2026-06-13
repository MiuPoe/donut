"use client";

import { useState } from "react";
import { RepartidorGreeting } from "@/components/organisms/RepartidorGreeting";
import { RouteMap } from "@/components/organisms/RouteMap";
import { DeliveryQueue } from "@/components/organisms/DeliveryQueue";
import { ActiveDeliveryBanner } from "@/components/molecules/ActiveDeliveryBanner";
import { Toast } from "@/components/organisms/Toast";
import { Delivery } from "@/types/delivery";

const INITIAL_DELIVERIES: Delivery[] = [
  { id: "1041", clientName: "Hotel Presidente", type: "especial", payment: "prepagado", address: "Av. Arce 2021", district: "San Jorge", status: "activo", order: 1 },
  { id: "1042", clientName: "María López", type: "normal", payment: "cobrar", amount: 45, address: "C. Loayza 258", district: "Centro", status: "pendiente", order: 2 },
  { id: "1043", clientName: "Colegio San Andrés", type: "especial", payment: "prepagado", address: "Av. Baptista 390", district: "Miraflores", status: "pendiente", order: 3 },
  { id: "1044", clientName: "Jorge Mamani", type: "normal", payment: "cobrar", amount: 67, address: "C. Illampu 908", district: "Garita Lima", status: "pendiente", order: 4 },
];

export default function RepartidorPage() {
  const [deliveries, setDeliveries] = useState<Delivery[]>(INITIAL_DELIVERIES);
  const [delivered, setDelivered] = useState(12);
  const [cashCollected, setCashCollected] = useState(150);
  const [toast, setToast] = useState({ open: false, title: "", subtitle: "" });

  const active = deliveries.find((d) => d.status === "activo") ?? null;
  const pending = deliveries.filter((d) => d.status === "pendiente").length;

  const handleMarkDelivered = () => {
    if (!active) return;

    setDeliveries((prev) => {
      const updated = prev.map((d) =>
        d.id === active.id ? { ...d, status: "entregado" as const } : d
      );
      const nextPending = updated.find((d) => d.status === "pendiente");
      if (nextPending) {
        return updated.map((d) =>
          d.id === nextPending.id ? { ...d, status: "activo" as const } : d
        );
      }
      return updated;
    });

    setDelivered((d) => d + 1);
    if (active.payment === "cobrar" && active.amount) {
      setCashCollected((c) => c + active.amount!);
    }
    setToast({
      open: true,
      title: "¡Entrega exitosa!",
      subtitle: `Marcaste #${active.id} (${active.clientName}) como entregado.`,
    });
  };

  const handleLost = () => {
    setToast({
      open: true,
      title: "Mensaje enviado",
      subtitle: `Notificamos a ${active?.clientName ?? "el cliente"} que estás en camino.`,
    });
  };

  return (
    <>
      <RepartidorGreeting
        name="Carlos Repartidor"
        cashCollected={cashCollected}
        delivered={delivered}
        pending={pending}
        totalAssigned={16}
      />
      <RouteMap onLostClick={handleLost} />
      <DeliveryQueue deliveries={deliveries} />
      <ActiveDeliveryBanner delivery={active} onMarkDelivered={handleMarkDelivered} />

      <Toast
        open={toast.open}
        title={toast.title}
        subtitle={toast.subtitle}
        variant="info"
        onClose={() => setToast((t) => ({ ...t, open: false }))}
      />
    </>
  );
}