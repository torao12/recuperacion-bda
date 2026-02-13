import Link from 'next/link';

const reports = [
  { title: 'Desempeño de Cursos', href: '/reports/category', desc: 'Métricas generales por categoría de producto.' },
  { title: 'Asistencia por Grupo', href: '/reports/growth', desc: 'Crecimiento de ingresos y métricas mensuales.' },
  { title: 'Ranking de Alumnos', href: '/reports/ranking', desc: 'Posicionamiento de productos más vendidos.' },
  { title: 'Clientes VIP', href: '/reports/vip', desc: 'Segmentación de clientes con mayor gasto.' },
  { title: 'Riesgos Regionales', href: '/reports/risks', desc: 'Análisis de tasas de error y cancelaciones por país.' }
];

export default function Home() {
  return (
    <div>
      <h1>Dashboard de Analítica</h1>
      
      <div className="card-grid">
        {reports.map((r) => (
          <Link key={r.href} href={r.href} className="card">
            <h3>{r.title}</h3>
            <p>{r.desc}</p>
            <div style={{ marginTop: '1rem', color: '#567C8D', fontWeight: 'bold' }}>
              Ver reporte →
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}