import { ReportTable } from '@/components/ReportTable';
import Link from 'next/link';

async function getData(page: number) {
  const apiUrl = process.env.API_URL || 'http://localhost:3000';
  const res = await fetch(`${apiUrl}/api/reports/ranking?page=${page}`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to fetch');
  return res.json();
}

export default async function Page({ searchParams }: { searchParams: { page?: string } }) {
  const page = Number(searchParams?.page) || 1;
  const data = await getData(page);

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">Product Rankings</h1>
      <ReportTable headers={['Product', 'Category', 'Units Sold', 'Rank']} data={data} />
      <div className="mt-6 flex gap-4">
        <Link href={`?page=${page > 1 ? page - 1 : 1}`} className="px-4 py-2 border rounded">Prev</Link>
        <Link href={`?page=${page + 1}`} className="px-4 py-2 border rounded">Next</Link>
      </div>
    </div>
  );
}