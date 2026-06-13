import styles from "./DeliveryBadge.module.css";

interface DeliveryBadgeProps {
  variant: "especial" | "normal" | "prepagado" | "cobrar" | "entregado";
  label?: string;
}

const LABELS = {
  especial: "Especial",
  normal: "Normal",
  prepagado: "PREPAGADO",
  cobrar: "Cobrar",
  entregado: "ENTREGADO",
};

export function DeliveryBadge({ variant, label }: DeliveryBadgeProps) {
  return (
    <span className={`${styles.badge} ${styles[variant]}`}>
      {label ?? LABELS[variant]}
    </span>
  );
}