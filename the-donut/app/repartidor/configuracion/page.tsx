"use client";

import { Moon, Sun } from "lucide-react";
import { Switch } from "@/components/atoms/Switch";
import { useDarkMode } from "@/lib/useDarkMode";
import styles from "./configuracion.module.css";

export default function ConfiguracionPage() {
  const { isDark, toggle } = useDarkMode();

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>Configuración</h1>
        <p className={styles.subtitle}>Personaliza tu experiencia</p>
      </header>

      <section className={styles.section}>
        <div className={styles.item}>
          <div className={styles.itemInfo}>
            <div className={styles.itemIcon}>
              {isDark ? <Moon size={20} /> : <Sun size={20} />}
            </div>
            <div>
              <h3 className={styles.itemTitle}>Modo Oscuro</h3>
              <p className={styles.itemDescription}>
                {isDark ? "Activado · pantalla oscura" : "Desactivado · pantalla clara"}
              </p>
            </div>
          </div>
          <Switch checked={isDark} onChange={toggle} />
        </div>
      </section>
    </div>
  );
}