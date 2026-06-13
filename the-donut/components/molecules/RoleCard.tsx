import Link from "next/link";
import { LucideIcon } from "lucide-react";

interface RoleCardProps {
  href: string;
  icon: LucideIcon;
  title: string;
  description: string;
  accentColor: string;
}

export function RoleCard({
  href,
  icon: Icon,
  title,
  description,
  accentColor,
}: RoleCardProps) {
  return (
    <Link
      href={href}
      className="group block rounded-2xl p-6 transition-all hover:scale-[1.02] hover:shadow-2xl border border-white/5"
      style={{ backgroundColor: "#2A2438" }}
    >
      <div
        className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4"
        style={{ backgroundColor: accentColor }}
      >
        <Icon className="w-7 h-7 text-white" />
      </div>
      <h3 className="text-xl font-bold text-white mb-1">{title}</h3>
      <p className="text-sm text-white/60 mb-4">{description}</p>
      <div
        className="text-sm font-semibold group-hover:text-white transition-colors"
        style={{ color: "#C4B5FD" }}
      >
        Entrar →
      </div>
    </Link>
  );
}