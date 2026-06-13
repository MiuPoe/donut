"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Map, Package, History, Settings, LogOut } from "lucide-react";
import { Logo } from "@/components/molecules/Logo";
import styles from "./RepartidorSidebar.module.css";

const NAV_ITEMS = [
  { href: "/repartidor", label: "Ruta del Día", icon: Map },
  { href: "/repartidor/pedidos", label: "Pedidos por Entregar", icon: Package },
  { href: "/repartidor/historial", label: "Historial", icon: History },
  { href: "/repartidor/configuracion", label: "Configuración", icon: Settings },
];

export function RepartidorSidebar() {
  const pathname = usePathname();

  return (
    <aside className={styles.sidebar}>
      <div className={styles.brand}>
        <Logo theme="light" />
      </div>

      <nav className={styles.nav}>
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`${styles.navItem} ${isActive ? styles.active : ""}`}
            >
              <Icon size={18} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className={styles.footer}>
        <Link href="/" className={styles.logout}>
          <LogOut size={18} />
          <span>Cerrar Sesión</span>
        </Link>
      </div>
    </aside>
  );
}