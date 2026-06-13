import { ChefHat, ShoppingBag, Truck } from "lucide-react";
import { RoleCard } from "@/components/molecules/RoleCard";

export function RoleSelector() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full max-w-4xl">
      <RoleCard
        href="/cocinero"
        icon={ChefHat}
        title="Cocinero"
        description="Gestiona pedidos, inventario y producción del día."
        accentColor="#EC4899"
      />
      <RoleCard
        href="/cliente"
        icon={ShoppingBag}
        title="Cliente"
        description="Pide tus donas favoritas y sigue tu pedido en vivo."
        accentColor="#8B5CF6"
      />
      <RoleCard
        href="/repartidor"
        icon={Truck}
        title="Repartidor"
        description="Optimiza tu ruta y entrega los pedidos del día."
        accentColor="#E91E63"
      />
    </div>
  );
}