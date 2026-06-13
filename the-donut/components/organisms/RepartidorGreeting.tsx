import { Bell } from "lucide-react";
import { Logo } from "@/components/molecules/Logo";
import styles from "./RepartidorGreeting.module.css";

interface RepartidorGreetingProps {
  name: string;
  cashCollected: number;
  delivered: number;
  pending: number;
  totalAssigned: number;
}

export function RepartidorGreeting({
  name,
  cashCollected,
  delivered,
  pending,
  totalAssigned,
}: RepartidorGreetingProps) {
  return (
    <header className={styles.header}>
      <div className={styles.topRow}>
        <Logo theme="white" />
        <button className={styles.bellButton} aria-label="Notificaciones">
          <Bell size={18} />
        </button>
      </div>

      <div className={styles.greeting}>
        <h1 className={styles.hello}>
          Hola, {name} <span className={styles.wave}>👋</span>
        </h1>
        <p className={styles.subtitle}>Tu ruta de hoy</p>
      </div>

      <div className={styles.stats}>
        <div className={styles.stat}>
          <span className={styles.statLabel}>Resumen del Día</span>
          <span className={styles.statValue}>Bs. {cashCollected}</span>
          <span className={styles.statHint}>cobrado en efectivo</span>
        </div>
        <div className={styles.statDivider} />
        <div className={styles.stat}>
          <span className={styles.statLabel}>Pedidos Entregados</span>
          <span className={styles.statValue}>{delivered}</span>
        </div>
        <div className={styles.statDivider} />
        <div className={styles.stat}>
          <span className={styles.statLabel}>Pendientes</span>
          <span className={styles.statValueWarn}>{pending}</span>
          <span className={styles.statHint}>de {totalAssigned} asignados</span>
        </div>
      </div>
    </header>
  );
}