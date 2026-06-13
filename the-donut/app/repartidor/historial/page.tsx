"use client";

import { DeliveryCard } from "@/components/molecules/DeliveryCard";
import { Delivery } from "@/types/delivery";
import styles from "./historial.module.css";

const HISTORY: Delivery[] = [
  { id: "1030", clientName: "Restaurant El Mirador", type: "especial", payment: "prepagado", address: "Av. Sánchez Lima 2160", district: "Sopocachi", status: "entregado", order: 1 },
  { id: "1031", clientName: "Casa Familiar Rojas", type: "normal", payment: "cobrar", amount: 35, address: "C. Murillo 423", district: "Centro", status: "entregado", order: 2 },
  { id: "1032", clientName: "Oficina La Paz Bs.", type: "especial", payment: "prepagado", address: "Av. Ballivián 555", district: "Calacoto", status: "entregado", order: 3 },
  { id: "1033", clientName: "Carla Mendoza", type: "normal", payment: "cobrar", amount: 22, address: "C. 20 de Octubre", district: "Sopocachi", status: "entregado", order: 4 },
  { id: "1034", clientName: "Banco Sol", type: "especial", payment: "prepagado", address: "Av. Mariscal Santa Cruz", district: "Centro", status: "entregado", order: 5 },
  { id: "1035", clientName: "Daniel Quispe", type: "normal", payment: "cobrar", amount: 18, address: "Av. Buenos Aires 891", district: "Pura Pura", status: "entregado", order: 6 },
  { id: "1036", clientName: "Hotel Real", type: "especial", payment: "prepagado", address: "Plaza Avaroa", district: "Sopocachi", status: "entregado", order: 7 },
  { id: "1037", clientName: "Comida Cobee", type: "normal", payment: "cobrar", amount: 75, address: "Av. Costanera", district: "Cota Cota", status: "entregado", order: 8 },
  { id: "1038", clientName: "Empresa Yo Decido", type: "especial", payment: "prepagado", address: "C. Capitán Castrillo", district: "San Pedro", status: "entregado", order: 9 },
  { id: "1039", clientName: "Liliana Torres", type: "normal", payment: "cobrar", amount: 30, address: "Av. del Maestro", district: "Villa Fátima", status: "entregado", order: 10 },
  { id: "1040", clientName: "Restaurant Vienna", type: "especial", payment: "prepagado", address: "Federico Suazo 1905", district: "Centro", status: "entregado", order: 11 },
  { id: "1041", clientName: "Café Alexander", type: "normal", payment: "cobrar", amount: 42, address: "Av. 16 de Julio", district: "Centro", status: "entregado", order: 12 },
];

export default function HistorialPage() {
  const totalCash = HISTORY.filter(d => d.payment === "cobrar")
    .reduce((sum, d) => sum + (d.amount ?? 0), 0);

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>Historial de Entregas</h1>
        <p className={styles.subtitle}>Pedidos completados hoy</p>
      </header>

      <div className={styles.stats}>
        <div className={styles.statBox}>
          <span className={styles.statLabel}>Entregadas</span>
          <span className={styles.statValue}>{HISTORY.length}</span>
        </div>
        <div className={styles.statBox}>
          <span className={styles.statLabel}>Total Cobrado</span>
          <span className={styles.statValueGreen}>Bs. {totalCash}</span>
        </div>
      </div>

      <div className={styles.list}>
        {HISTORY.map((d) => (
          <DeliveryCard key={d.id} delivery={d} />
        ))}
      </div>
    </div>
  );
}