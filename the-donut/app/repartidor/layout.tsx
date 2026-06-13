import { RepartidorSidebar } from "@/components/organisms/RepartidorSidebar";
import styles from "./repartidor.module.css";

export default function RepartidorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={styles.layout}>
      <RepartidorSidebar />
      <div className={styles.content}>{children}</div>
    </div>
  );
}