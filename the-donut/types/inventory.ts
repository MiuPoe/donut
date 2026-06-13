export type IngredientStatus = "ok" | "bajo" | "agotado";

export interface Ingredient {
  id: string;
  name: string;
  amount: number;
  unit: string;
  status: IngredientStatus;
}