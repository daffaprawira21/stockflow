'use client';

import { useRouter } from 'next/navigation';
import { SearchInput } from '@/components/ui/SearchInput';
import { Pagination } from '@/components/ui/Pagination';

const STATUS_OPTIONS = [
  { value: '', label: 'All statuses' },
  { value: 'PENDING', label: 'Pending' },
  { value: 'CONFIRMED', label: 'Confirmed' },
  { value: 'SHIPPED', label: 'Shipped' },
  { value: 'CANCELLED', label: 'Cancelled' },
] as const;

type OrdersFiltersProps = {
  search: string;
  status: string;
  sortBy: string;
  sortOrder: string;
  page: number;
  totalPages: number;
  totalItems: number;
};

export function OrdersFilters({
  search,
  status,
  sortBy,
  sortOrder,
  page,
  totalPages,
  totalItems,
}: OrdersFiltersProps) {
  // ponytail: replaced useSearchParams with router.push built from props.
  // This removes the Suspense requirement, which was the main driver of
  // the 45KB app chunk. The filter values come from the server page.
  const router = useRouter();

  function buildUrl(params: Record<string, string>): string {
    const qs = new URLSearchParams(params).toString();
    return `/orders${qs ? `?${qs}` : ''}`;
  }

  return (
    <div>
      <div className="filter-bar">
        <div style={{ flex: '1 1 200px', minWidth: 200 }}>
          <SearchInput
            value={search}
            placeholder="Search by order number…"
            basePath="/orders"
          />
        </div>
        <select
          value={status}
          onChange={(event) => {
            const params: Record<string, string> = {};
            if (search) params.search = search;
            if (event.target.value !== '') params.status = event.target.value;
            if (sortBy !== 'createdAt' || sortOrder !== 'desc') {
              params.sortBy = sortBy;
              params.sortOrder = sortOrder;
            }
            router.push(buildUrl(params) as never);
          }}
          aria-label="Status"
          style={{ padding: '0.5rem 0.75rem' }}
        >
          {STATUS_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <select
          value={`${sortBy}:${sortOrder}`}
          onChange={(event) => {
            const [field, direction] = event.target.value.split(':');
            const params: Record<string, string> = {};
            if (search) params.search = search;
            if (status) params.status = status;
            if (field !== 'createdAt' || direction !== 'desc') {
              params.sortBy = field;
              params.sortOrder = direction;
            }
            router.push(buildUrl(params) as never);
          }}
          aria-label="Sort"
          style={{ padding: '0.5rem 0.75rem' }}
        >
          <option value="createdAt:desc">Created ↓</option>
          <option value="createdAt:asc">Created ↑</option>
          <option value="orderNumber:desc">Number ↓</option>
          <option value="orderNumber:asc">Number ↑</option>
        </select>
      </div>

      <Pagination
        page={page}
        totalPages={totalPages}
        totalItems={totalItems}
        basePath="/orders"
        noun="order"
      />
    </div>
  );
}
