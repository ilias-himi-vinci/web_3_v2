import { z } from 'zod';

export interface User {
  id: number;
  name: string;
  email: string;
  bankAccount?: string | null;
}

export interface Category {
  id: number;
  name: string;
  color: string;
}

export interface Expense {
  id: number;
  date: string;
  description: string;
  amount: number;
  payerId: number;
  payer?: User;
  categoryId?: number | null;
  category?: Category | null;
  participants?: User[];
}

export const expenseFilterSchema = z.object({
  amount: z.coerce.number().nonnegative().optional(),
  payerId: z.coerce.number().int().positive().optional(),
  categoryId: z.coerce.number().int().positive().optional(),
});

export type ExpenseFilter = z.infer<typeof expenseFilterSchema>;