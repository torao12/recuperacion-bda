import { NextResponse } from 'next/server';
import { query } from '@/lib/db';

export async function GET() {
  try {
    const result = await query(
      'SELECT * FROM vw_regional_risks ORDER BY failure_rate_percentage DESC'
    );
    return NextResponse.json(result.rows);
  } catch (error: any) {
    console.error(" Error en API Risks:", error.message);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}