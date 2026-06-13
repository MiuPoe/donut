import { IconBadge } from "@/components/atoms/IconBadge";
import { Ingredient } from "@/types/inventory";
import styles from "./IngredientRow.module.css";

interface IngredientRowProps {
  ingredient: Ingredient;
}

export function IngredientRow({ ingredient }: IngredientRowProps) {
  return (
    <div className={styles.row}>
      <span className={styles.name}>{ingredient.name}</span>
      <div className={styles.right}>
        <span className={styles.amount}>
          {ingredient.amount} {ingredient.unit}
        </span>
        {ingredient.status !== "ok" && <IconBadge variant={ingredient.status} />}
      </div>
    </div>
  );
}