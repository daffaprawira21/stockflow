'use client';

import { useRouter } from 'next/navigation';
import { SearchInput } from '@/components/ui/SearchInput';
import { Pagination } from '@/components/ui/Pagination';

type ProductsFiltersProps = {
  search: string;
  isActive: string;
  sortBy: string;
  sortOrder: string;
  page: number;
  totalPages: number;
  totalItems: number;
};

export function ProductsFilters({
  search,
  isActive,
  sortBy,
  sortOrder,
  page,
  totalPages,
  totalItems,
}: ProductsFiltersProps) {
  // ponytail: replaced useSearchParams with router.push built from props.
  // This removes the Suspense requirement, which was the main driver of
  // the 45KB app chunk. The filter values come from the server page.
  const router = useRouter();

  function buildUrl(params: Record<string, string>): string {
    const qs = new URLSearchParams(params).toString();
    return `/products${qs ? `?${qs}` : ''}`;
  }

  return (
    <div>
      <div className="filter-bar">
        <div style={{ flex: '1 1 200px', minWidth: 200 }}>
          <SearchInput
            value={search}
            placeholder="Search by name or SKU…"
            basePath="/products"
          />
        </div>
        <select
          value={isActive}
          onChange={(e) => {
            const params: Record<string, string> = {};
            if (search) params.search = search;
            if (e.target.value !== '') params.isActive = e.target.value;
            if (sortBy !== 'name' || sortOrder !== 'asc') {
              params.sortBy = sortBy;
              params.sortOrder = sortOrder;
            }
            router.push(buildUrl(params) as never);
          }}
          aria-label="Status"
          style={{ padding: '0.5rem 0.75rem' }}
        >
          <option value="">All</option>
          <option value="true">Active</option>
          <option value="false">Inactive</option>
        </select>
        <select
          value={`${sortBy}:${sortOrder}`}
          onChange={(e) => {
            const [field, direction] = e.target.value.split(':');
            const params: Record<string, string> = {};
            if (search) params.search = search;
            if (isActive) params.isActive = isActive;
            if (field !== 'name' || direction !== 'asc') {
              params.sortBy = field;
              params.sortOrder = direction;
            }
            router.push(buildUrl(params) as never);
          }}
          aria-label="Sort"
          style={{ padding: '0.5rem 0.75rem' }}
        >
          <option value="name:asc">Name ↑</option>
          <option value="name:desc">Name ↓</option>
          <option value="sku:asc">SKU ↑</option>
          <option value="sku:desc">SKU ↓</option>
          <option value="price:asc">Price ↑</option>
          <option value="price:desc">Price ↓</option>
          <option value="stock:asc">Stock ↑</option>
          <option value="stock:desc">Stock ↓</option>
          <option value="createdAt:asc">Created ↑</option>
          <option value="createdAt:desc">Created ↓</option>
        </select>
      </div>

      <Pagination
        page={page}
        totalPages={totalPages}
        totalItems={totalItems}
        basePath="/products"
        noun="product"
      />
    </div>
  );
}
