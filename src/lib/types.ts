// Define your domain types here
export interface Item {
  id: number;
  name: string;
  description?: string;
  createdAt: Date;
  updatedAt: Date;
}
