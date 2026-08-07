"use client";

import type { FilterOption } from "@/data/types";

export type FilterGroup = {
  id: string;
  label: string;
  options: FilterOption[];
  value: string;
};

export type ProductFiltersProps = {
  groups: FilterGroup[];
  onChange: (groupId: string, value: string) => void;
  onReset: () => void;
  resultCount: number;
};

export function ProductFilters({ groups, onChange, onReset, resultCount }: ProductFiltersProps) {
  const hasActive = groups.some((group) => group.value !== "all");

  return (
    <div className="border-y border-line py-8">
      <div className="flex flex-col gap-8">
        {groups.map((group) => (
          <div key={group.id} className="flex flex-col gap-3 md:flex-row md:items-center md:gap-8">
            <p className="eyebrow shrink-0 md:w-28">{group.label}</p>
            <div className="flex flex-wrap gap-2">
              {group.options.map((option) => {
                const active = group.value === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => onChange(group.id, option.value)}
                    aria-pressed={active}
                    className={[
                      "rounded-full border px-5 py-2 text-body-sm transition-all duration-500 ease-luxe",
                      active
                        ? "border-transparent bg-teal-900 text-canvas shadow-soft"
                        : "border-line text-ink-soft hover:border-line-gold hover:text-ink",
                    ].join(" ")}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 flex items-center justify-between gap-4 border-t border-line pt-5">
        <p className="text-body-sm text-mist">
          {resultCount} محصول
        </p>
        {hasActive ? (
          <button
            type="button"
            onClick={onReset}
            className="text-body-sm text-gold-deep transition-colors duration-500 hover:text-ink"
          >
            حذف فیلترها
          </button>
        ) : null}
      </div>
    </div>
  );
}
