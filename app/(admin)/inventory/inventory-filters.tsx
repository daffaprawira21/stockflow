'use client';

import { useRouter } from 'next/navigation';
import { SearchInput } from '@/components/ui/SearchInput';
import { Pagination } from '@/components/ui/Pagination';

type InventoryFiltersProps = {
  search: string;
  lowStock: string;
  page: number;
  totalPages: number;
  totalItems: number;
};

export function InventoryFilters({
  search,
  lowStock,
  page,
  totalPages,
  totalItems,
}: InventoryFiltersProps) {
  // ponytail: replaced useSearchParams with Link (href built from props).
  // This removes the Suspense requirement, which was the main driver of
  // the 45KB app chunk. The search/lowStock values come from the server
  // page; user edits push a new URL via Link, which re-renders the server
  // page and re-fetches the data.
  const router = useRouter();

  function buildUrl(params: Record<string, string>): string {
    const qs = new URLSearchParams(params).toString();
    return `/inventory${qs ? `?${qs}` : ''}`;
  }
  return (
    <div>
      <div className="filter-bar">
        <div style={{ flex: '1 1 200px', minWidth: 200 }}>
          <SearchInput
            value={search}
            placeholder="Search by name or SKU…"
            basePath="/inventory"
          />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <label
            htmlFor="low-stock"
            style={{ fontSize: '0.75rem', color: 'var(--color-ink-muted)', fontWeight: 500 }}
          >
            Low stock ≤
          </label>
          <input
            id="low-stock"
            type="number"
            min="0"
            step="1"
            defaultValue={lowStock}
            onBlur={(event) => {
              const params: Record<string, string> = {};
              if (search) params.search = search;
              if (event.target.value !== '') params.lowStock = event.target.value;
              router.push(buildUrl(params) as never);
            }}
            style={{ width: 80 }}
          />
        </div>
      </div>

      <Pagination
        page={page}
        totalPages={totalPages}
        totalItems={totalItems}
        basePath="/inventory"
        noun="item"
      />
    </div>
  );
}
