import { db } from "../src/prisma/db.ts";
import type { User } from "../types/Expense.ts";

const getAllUsers = async (): Promise<User[]> => {
  const users = await db.orm.public.User.all();
  return users as unknown as User[];
};

export { getAllUsers };