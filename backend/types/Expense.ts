export interface User {
  id: number;
  name: string;
  email: string;
  bankAccount?: string | null;
}

export interface Expense {
  id: number;
  date: string;
  description: string;
  amount: number;
  payerId: number;
  payer?: User;
  participants?: User[];
}