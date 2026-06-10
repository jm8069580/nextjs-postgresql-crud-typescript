import { itemService } from '@/services/itemService';
import { CreateItemSchema } from '@/lib/validation';
import { NextRequest, NextResponse } from 'next/server';

export async function GET() {
  try {
    const items = await itemService.getAll();
    return NextResponse.json(items);
  } catch (error) {
    console.error('GET /api/items error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch items' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest, res) {
  try {
    const body = await request.json();
    const data = CreateItemSchema.parse(body);
    const item = await itemService.create(data);
    return NextResponse.json(item, { status: 201 });
  } catch (error: any) {
    console.error('POST /api/items error:', error);
    if (error.name === 'ZodError') {
      return NextResponse.json(
        { error: 'Validation failed', details: error.errors },
        { status: 400 }
      );
    }
    return NextResponse.json(
      { error: 'Failed to create item' },
      { status: 500 }
    );
  }
}
