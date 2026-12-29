import {
  Factory,
  Landmark,
  ShoppingCart,
  Users,
  type LucideIcon,
} from "lucide-react";

/*
 * Pemetaan slug modul → ikon lucide.
 * Dipakai bersama oleh kartu overview dan halaman detail,
 * supaya ikon satu modul selalu konsisten di kedua tempat.
 */
export const MODULE_ICONS: Record<string, LucideIcon> = {
  nfp: Users,
  cpi: ShoppingCart,
  ppi: Factory,
  fomc: Landmark,
};

export function moduleIcon(slug: string): LucideIcon {
  return MODULE_ICONS[slug] ?? Users;
}
