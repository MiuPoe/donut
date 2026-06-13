export type OrderStatus = "pendiente" | "preparacion" | "completado";

export interface OrderItem {
  flavorName: string;
  quantity: number;
}

export interface Order {
  id: string;
  clientName: string;
  createdAt: string;
  waitMinutes: number;
  status: OrderStatus;
  isSpecial: boolean;
  items: OrderItem[];
}