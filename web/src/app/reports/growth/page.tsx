import { ReportTable } from '@/components/ReportTable';
import Link from 'next/link';

async function getData(page: number) {
  const apiUrl = process.env.API_URL || 'http://127.0.0.1:3000';
  const res = await fetch(`${apiUrl}/api/reports/growth?page=${page}`, { cache: 'no-store' });
  if (!res.ok) throw new Error('API Error');
  return res.json();
}

export default async function Page({ searchParams }: { searchParams: { page?: string } }) {
  const page = Number(searchParams?.page) || 1;
  const data = await getData(page);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1>Crecimiento Mensual</h1>
      
      <ReportTable 
        headers={['Mes', 'Ingresos', 'Mes Anterior', 'Crecimiento (%)']} 
        data={data} 
      />

      <div className="mt-6 flex justify-end gap-3">
        <Link 
          href={`?page=${page > 1 ? page - 1 : 1}`} 
          className={`btn-pagination ${page === 1 ? 'opacity-50 cursor-not-allowed' : ''}`}
          aria-disabled={page === 1}
        >
          Anterior
        </Link>
        <Link 
          href={`?page=${page + 1}`} 
          className="btn-pagination"
        >
          Siguiente
        </Link>
      </div>
    </div>
  );
}