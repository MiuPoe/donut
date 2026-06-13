export type NotificationVariant = "new-order" | "low-stock" | "order-done" | "out-of-stock";

export interface AppNotification {
  id: string;
  variant: NotificationVariant;
  title: string;
  subtitle: string;
  badge?: "BAJO" | "AGOTADO";
}