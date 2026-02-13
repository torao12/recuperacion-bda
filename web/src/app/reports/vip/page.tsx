import { ReportTable } from '@/components/ReportTable';
import Link from 'next/link';

async function getData(page: number, query: string) {
  const apiUrl = process.env.API_URL || 'http://localhost:3000';
  const res = await fetch(`${apiUrl}/api/reports/vip?page=${page}&query=${query}`, { cache: 'no-store' });
  if (!res.ok) throw new Error('API Error');
  return res.json();
}

export default async function Page({ searchParams }: { searchParams: { page?: string; q?: string } }) {
  const page = Number(searchParams?.page) || 1;
  const query = searchParams?.q || '';
  const data = await getData(page, query);

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h1>Clientes VIP</h1>

      <form className="mb-8 flex gap-2">
        <input name="q" defaultValue={query} placeholder="Buscar cliente o país..." className="border-2 border-sky-blue p-2 rounded-lg flex-grow max-w-sm" />
        <button type="submit" className="btn-primary py-2 px-6">Buscar</button>
      </form>

      <ReportTable 
        headers={['Nombre', 'País', 'Órdenes', 'Total Gastado', 'Categoría', 'Ticket Prom.']} 
        data={data} 
      />

      <div className="mt-8 flex gap-4">
        <Link href={`?page=${page > 1 ? page - 1 : 1}&q=${query}`} className="btn-secondary">Anterior</Link>
        <Link href={`?page=${page + 1}&q=${query}`} className="btn-secondary">Siguiente</Link>
      </div>
    </div>
  );
}