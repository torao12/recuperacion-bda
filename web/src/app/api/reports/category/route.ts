import { NextResponse } from 'next/server';
import { query } from '@/lib/db';

export async function GET() {
  try {
    const result = await query(
      'SELECT * FROM vw_category_performance ORDER BY total_revenue DESC'
    );
    return NextResponse.json(result.rows);
  } catch (error: any) {
    console.error(" Error en API Category:", error.message);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}