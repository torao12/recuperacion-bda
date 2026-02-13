import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { PaginationSchema, SearchSchema } from '@/lib/validations';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const pagination = PaginationSchema.parse({
      page: searchParams.get('page'),
      limit: searchParams.get('limit'),
    });
    const search = SearchSchema.parse({
      query: searchParams.get('query'),
    });

    const offset = (pagination.page - 1) * pagination.limit;
    let dbResult;

    if (search.query) {
      dbResult = await query(
        `SELECT * FROM vw_vip_customers 
         WHERE name ILIKE $1 OR country ILIKE $1
         ORDER BY total_spent DESC
         LIMIT $2 OFFSET $3`,
        [`%${search.query}%`, pagination.limit, offset]
      );
    } else {
      dbResult = await query(
        `SELECT * FROM vw_vip_customers 
         ORDER BY total_spent DESC
         LIMIT $1 OFFSET $2`,
        [pagination.limit, offset]
      );
    }
    return NextResponse.json(dbResult.rows);
  } catch (error: any) {
    console.error("Error en API VIP:", error.message);
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}