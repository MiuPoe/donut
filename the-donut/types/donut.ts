export interface Donut {
  id: string;
  flavor: string;
  color: string;
  price: number;
  emoji?: string;
}

export const DONUT_FLAVORS = [
  { id: "chocolate", flavor: "Chocolate", color: "#7C3AED", emoji: "🍫" },
  { id: "fresa-pink", flavor: "Fresa Pink", color: "#EC4899", emoji: "🍓" },
  { id: "vainilla", flavor: "Vainilla", color: "#FDE68A", emoji: "🍦" },
  { id: "arcoiris", flavor: "Arcoíris", color: "#06B6D4", emoji: "🌈" },
  { id: "moca", flavor: "Moca", color: "#92400E", emoji: "☕" },
  { id: "limon", flavor: "Limón", color: "#84CC16", emoji: "🍋" },
] as const;