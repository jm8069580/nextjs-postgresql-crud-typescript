import { query } from '@/db/client';
import type { Item, CreateItem, UpdateItem } from '@/lib/validation';

export const itemService = {
  async getAll(): Promise<Item[]> {
    const result = await query(
      'SELECT id, name, description, created_at as "createdAt", updated_at as "updatedAt" FROM items ORDER BY created_at DESC'
    );
    return result.rows;
  },

  async getById(id: number): Promise<Item | null> {
    const result = await query(
      'SELECT id, name, description, created_at as "createdAt", updated_at as "updatedAt" FROM items WHERE id = $1',
      [id]
    );
    return result.rows[0] || null;
  },

  async create(data: CreateItem): Promise<Item> {
    const result = await query(
      'INSERT INTO items (name, description, created_at, updated_at) VALUES ($1, $2, NOW(), NOW()) RETURNING id, name, description, created_at as "createdAt", updated_at as "updatedAt"',
      [data.name, data.description || null]
    );
    return result.rows[0];
  },

  async update(id: number, data: UpdateItem): Promise<Item | null> {
    const updates: string[] = [];
    const values: unknown[] = [];
    let paramCount = 1;

    if (data.name !== undefined) {
      updates.push(`name = $${paramCount++}`);
      values.push(data.name);
    }
    if (data.description !== undefined) {
      updates.push(`description = $${paramCount++}`);
      values.push(data.description);
    }

    if (updates.length === 0) return this.getById(id);

    updates.push(`updated_at = NOW()`);
    values.push(id);

    const result = await query(
      `UPDATE items SET ${updates.join(', ')} WHERE id = $${paramCount} RETURNING id, name, description, created_at as "createdAt", updated_at as "updatedAt"`,
      values
    );

    return result.rows[0] || null;
  },

  async delete(id: number): Promise<boolean> {
    const result = await query('DELETE FROM items WHERE id = $1', [id]);
    return result.rowCount! > 0;
  },
};
