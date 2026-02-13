import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { PaginationSchema } from '@/lib/validations';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const params = PaginationSchema.parse({
      page: searchParams.get('page'),
      limit: searchParams.get('limit'),
    });
    const offset = (params.page - 1) * params.limit;

    const result = await query(
      `SELECT * FROM vw_product_rankings 
       ORDER BY category, rank_in_category ASC 
       LIMIT $1 OFFSET $2`,
      [params.limit, offset]
    );

    return NextResponse.json(result.rows);
  } catch (error: any) {
    console.error(" Error en API Ranking:", error.message);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}