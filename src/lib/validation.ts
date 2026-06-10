import { z } from 'zod';

export const ItemSchema = z.object({
  id: z.number().optional(),
  name: z.string().min(1, 'Name is required').max(255),
  description: z.string().max(1000).optional().nullable(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
});

export const CreateItemSchema = ItemSchema.pick({
  name: true,
  description: true,
});

export const UpdateItemSchema = ItemSchema.partial().pick({
  name: true,
  description: true,
});

export type Item = z.infer<typeof ItemSchema>;
export type CreateItem = z.infer<typeof CreateItemSchema>;
export type UpdateItem = z.infer<typeof UpdateItemSchema>;
