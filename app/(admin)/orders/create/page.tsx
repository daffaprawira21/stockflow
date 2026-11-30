import Link from 'next/link';
import dynamic from 'next/dynamic';
import { XIcon } from '@/components/ui/Icons';

// ponytail: lazy-load CreateOrderForm so the page header paints first.
const CreateOrderForm = dynamic(
  () => import('./create-order-form').then((m) => ({ default: m.CreateOrderForm })),
  { loading: () => <div className="card card-flat" style={{ maxWidth: 720, minHeight: 120 }}>Loading…</div> },
);

export default function CreateOrderPage() {
  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Create order</h1>
        <Link href="/orders" className="btn btn-ghost">
          <XIcon style={{ width: 14, height: 14 }} />
          Back to orders
        </Link>
      </div>
      <div className="card card-flat" style={{ maxWidth: 720 }}>
        <CreateOrderForm />
      </div>
    </div>
  );
}
