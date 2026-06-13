export type DeliveryType = "especial" | "normal";
export type PaymentType = "prepagado" | "cobrar";
export type DeliveryStatus = "pendiente" | "activo" | "entregado";

export interface Delivery {
  id: string;
  clientName: string;
  type: DeliveryType;
  payment: PaymentType;
  amount?: number;
  address: string;
  district: string;
  status: DeliveryStatus;
  order: number;
}