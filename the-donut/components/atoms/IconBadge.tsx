import styles from "./IconBadge.module.css";

interface IconBadgeProps {
  variant: "bajo" | "agotado";
}

export function IconBadge({ variant }: IconBadgeProps) {
  return (
    <span className={`${styles.badge} ${styles[variant]}`}>
      {variant === "bajo" ? "BAJO" : "AGOTADO"}
    </span>
  );
}