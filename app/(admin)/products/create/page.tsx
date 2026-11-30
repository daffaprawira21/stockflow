import Link from 'next/link';
import dynamic from 'next/dynamic';
import { XIcon } from '@/components/ui/Icons';

// ponytail: lazy-load CreateProductForm. The form is the main content but
// deferring its chunk lets the page header paint first, which is the LCP.
const CreateProductForm = dynamic(
  () => import('./create-product-form').then((m) => ({ default: m.CreateProductForm })),
  { loading: () => <div className="card card-flat" style={{ maxWidth: 640, minHeight: 120 }}>Loading…</div> },
);

export default function CreateProductPage() {
  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Create product</h1>
        <Link href="/products" className="btn btn-ghost">
          <XIcon style={{ width: 14, height: 14 }} />
          Back to products
        </Link>
      </div>
      <div className="card card-flat" style={{ maxWidth: 640 }}>
        <CreateProductForm />
      </div>
    </div>
  );
}
