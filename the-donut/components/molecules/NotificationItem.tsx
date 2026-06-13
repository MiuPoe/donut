import { Package, AlertTriangle, CheckCircle2, AlertOctagon } from "lucide-react";
import { IconBadge } from "@/components/atoms/IconBadge";
import { AppNotification } from "@/types/notification";
import styles from "./NotificationItem.module.css";

interface NotificationItemProps {
  notification: AppNotification;
}

const ICON_MAP = {
  "new-order": { Icon: Package, color: "#8b5cf6" },
  "low-stock": { Icon: AlertTriangle, color: "#f97316" },
  "order-done": { Icon: CheckCircle2, color: "#22c55e" },
  "out-of-stock": { Icon: AlertOctagon, color: "#ef4444" },
};

export function NotificationItem({ notification }: NotificationItemProps) {
  const { Icon, color } = ICON_MAP[notification.variant];

  return (
    <div className={styles.item}>
      <div
        className={styles.iconWrap}
        style={{ backgroundColor: `${color}20`, color }}
      >
        <Icon size={18} />
      </div>
      <div className={styles.body}>
        <div className={styles.titleRow}>
          <span className={styles.title}>{notification.title}</span>
          {notification.badge && (
            <IconBadge variant={notification.badge.toLowerCase() as "bajo" | "agotado"} />
          )}
        </div>
        <span className={styles.subtitle}>{notification.subtitle}</span>
      </div>
    </div>
  );
}