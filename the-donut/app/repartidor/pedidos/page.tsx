"use client";

import { DeliveryCard } from "@/components/molecules/DeliveryCard";
import { Delivery } from "@/types/delivery";
import styles from "./pedidos.module.css";

const ALL_PENDING: Delivery[] = [
  { id: "1041", clientName: "Hotel Presidente", type: "especial", payment: "prepagado", address: "Av. Arce 2021", district: "San Jorge", status: "activo", order: 1 },
  { id: "1042", clientName: "María López", type: "normal", payment: "cobrar", amount: 45, address: "C. Loayza 258", district: "Centro", status: "pendiente", order: 2 },
  { id: "1043", clientName: "Colegio San Andrés", type: "especial", payment: "prepagado", address: "Av. Baptista 390", district: "Miraflores", status: "pendiente", order: 3 },
  { id: "1044", clientName: "Jorge Mamani", type: "normal", payment: "cobrar", amount: 67, address: "C. Illampu 908", district: "Garita Lima", status: "pendiente", order: 4 },
  { id: "1045", clientName: "Café Vida", type: "normal", payment: "cobrar", amount: 92, address: "Av. 6 de Agosto 2455", district: "Sopocachi", status: "pendiente", order: 5 },
  { id: "1046", clientName: "Empresa Cobee", type: "especial", payment: "prepagado", address: "Calle 21 Calacoto", district: "Calacoto", status: "pendiente", order: 6 },
  { id: "1047", clientName: "Familia Pérez", type: "normal", payment: "cobrar", amount: 28, address: "Av. Saavedra 1320", district: "Miraflores", status: "pendiente", order: 7 },
  { id: "1048", clientName: "Hotel Europa", type: "especial", payment: "prepagado", address: "Tiahuanaco 64", district: "Centro", status: "pendiente", order: 8 },
];

export default function PedidosPage() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Pedidos por Entregar</h1>
          <p className={styles.subtitle}>Cola completa del día</p>
        </div>
        <span className={styles.count}>{ALL_PENDING.length}</span>
      </header>

      <div className={styles.list}>
        {ALL_PENDING.map((d) => (
          <DeliveryCard key={d.id} delivery={d} />
        ))}
      </div>
    </div>
  );
}