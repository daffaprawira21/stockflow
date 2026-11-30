'use client';

import { usePathname, useRouter } from 'next/navigation';
import { Pagination } from '@/components/ui/Pagination';

const MOVEMENT_TYPES = [
  'INITIAL_STOCK',
  'ORDER_CONFIRMED',
  'ORDER_CANCELLED',
  'ADJUSTMENT_IN',
  'ADJUSTMENT_OUT',
] as const;

type MovementsFiltersProps = {
  movementType: string;
  page: number;
  totalPages: number;
  totalItems: number;
};

export function MovementsFilters({
  movementType,
  page,
  totalPages,
  totalItems,
}: MovementsFiltersProps) {
  // ponytail: replaced useSearchParams with router.push built from props + pathname.
  const pathname = usePathname();
  const router = useRouter();

  function buildUrl(params: Record<string, string>): string {
    const qs = new URLSearchParams(params).toString();
    return qs ? `${pathname}?${qs}` : pathname;
  }

  return (
    <div>
      <div className="filter-bar">
        <select
          value={movementType}
          onChange={(event) => {
            const params: Record<string, string> = {};
            if (event.target.value !== '') params.movementType = event.target.value;
            router.push(buildUrl(params) as never);
          }}
          aria-label="Movement type"
          style={{ padding: '0.5rem 0.75rem' }}
        >
          <option value="">All movements</option>
          {MOVEMENT_TYPES.map((value) => (
            <option key={value} value={value}>
              {value}
            </option>
          ))}
        </select>
      </div>

      <Pagination
        page={page}
        totalPages={totalPages}
        totalItems={totalItems}
        basePath={pathname ?? '/inventory'}
        noun="movement"
      />
    </div>
  );
}
