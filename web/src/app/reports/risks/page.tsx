import { ReportTable } from '@/components/ReportTable';

async function getData() {
  const apiUrl = process.env.API_URL || 'http://localhost:3000';
  const res = await fetch(`${apiUrl}/api/reports/risks`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to fetch');
  return res.json();
}

export default async function Page() {
  const data = await getData();

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">Regional Risks</h1>
      <ReportTable headers={['Country', 'Total Orders', 'Problem Orders', 'Failure Rate (%)']} data={data} />
    </div>
  );
}