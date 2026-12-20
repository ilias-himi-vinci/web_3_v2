import { db } from '../src/prisma/db.ts';
import type { Category } from '../types/Expense.ts';

const getAllCategories = async (): Promise<Category[]> => {
  const categories = await db.orm.public.Category.all();
  return categories as unknown as Category[];
};

export { getAllCategories };