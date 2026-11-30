import Link from 'next/link';
import dynamic from 'next/dynamic';
import { XIcon } from '@/components/ui/Icons';

// ponytail: lazy-load AdjustStockForm so the page header paints first.
const AdjustStockForm = dynamic(
  () => import('./adjust-stock-form').then((m) => ({ default: m.AdjustStockForm })),
  { loading: () => <div className="card card-flat" style={{ maxWidth: 640, minHeight: 120 }}>Loading…</div> },
);

export default function AdjustStockPage() {
  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Adjust stock</h1>
        <Link href="/inventory" className="btn btn-ghost">
          <XIcon style={{ width: 14, height: 14 }} />
          Back to inventory
        </Link>
      </div>
      <div className="card card-flat" style={{ maxWidth: 640 }}>
        <AdjustStockForm />
      </div>
    </div>
  );
}
