import type { LucideIcon } from "lucide-react";
import { Database } from "lucide-react";

type EmptyStateProps = {
  icon?: LucideIcon;
  title: string;
  description: string;
  tags?: string[];
};

/*
 * Empty state bersama untuk halaman modul.
 *
 * Dipakai ketika dataset event historis belum tersedia —
 * menampilkan apa yang dibutuhkan tanpa mengarang hasil.
 */
export default function EmptyState({
  icon: Icon = Database,
  title,
  description,
  tags = [],
}: EmptyStateProps) {
  return (
    <div className="rounded-xl border border-dashed border-[rgba(255,255,255,0.14)] bg-[#17191C] p-6 md:p-8">
      <div className="flex items-start gap-4">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[rgba(255,255,255,0.08)] bg-[#202328]">
          <Icon aria-hidden="true" className="h-5 w-5 text-[#A3A3A3]" />
        </span>

        <div className="min-w-0">
          <p className="text-sm font-semibold text-[#F5F5F5]">
            {title}
          </p>

          <p className="mt-1.5 max-w-2xl text-[13px] leading-relaxed text-[#A3A3A3]">
            {description}
          </p>

          {tags.length > 0 && (
            <ul className="mt-4 flex flex-wrap gap-2">
              {tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-[rgba(255,255,255,0.08)] bg-[#202328] px-3 py-1 text-[10px] uppercase tracking-wider text-[#A3A3A3]"
                >
                  {tag}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
