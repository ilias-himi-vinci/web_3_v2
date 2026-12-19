import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import type { NewExpense } from '../types/Expense';

// 1. On définit les règles de validation avec Zod
const expenseSchema = z.object({
  payer: z.enum(['Alice', 'Bob'], {
    message: 'Le payeur doit être Alice ou Bob',
  }),
  date: z.string().min(1, 'La date est requise'),
  description: z.string().min(1, 'La description est requise'),
  amount: z.coerce
    .number({ message: 'Le montant doit être un nombre' })
    .positive('Le montant doit être strictement positif'),
});

// Type déduit automatiquement du schéma Zod
type ExpenseFormData = z.infer<typeof expenseSchema>;

interface ExpenseAddProps {
  addExpense: (newExpense: NewExpense) => Promise<void>;
}

export function ExpenseAdd({ addExpense }: ExpenseAddProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(expenseSchema), // 2. On branche Zod à react-hook-form
    defaultValues: {
      payer: 'Alice',
      date: new Date().toISOString().split('T')[0],
      description: '',
    },
  });

  const onSubmit = async (data: ExpenseFormData) => {
    await addExpense(data); // data.amount est déjà converti en nombre par z.coerce.number() !
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div>
        <label htmlFor="payer">Payeur :</label>
        <select id="payer" {...register('payer')}>
          <option value="Alice">Alice</option>
          <option value="Bob">Bob</option>
        </select>
        {errors.payer && <span style={{ color: 'red' }}>{errors.payer.message}</span>}
      </div>

      <div>
        <label htmlFor="date">Date :</label>
        <input id="date" type="date" {...register('date')} />
        {errors.date && <span style={{ color: 'red' }}>{errors.date.message}</span>}
      </div>

      <div>
        <label htmlFor="description">Description :</label>
        <input
          id="description"
          type="text"
          placeholder="Ex: Courses"
          {...register('description')}
        />
        {errors.description && (
          <span style={{ color: 'red' }}>{errors.description.message}</span>
        )}
      </div>

      <div>
        <label htmlFor="amount">Montant :</label>
        <input
          id="amount"
          type="number"
          step="0.01"
          placeholder="0.00"
          {...register('amount')}
        />
        {errors.amount && (
          <span style={{ color: 'red' }}>{errors.amount.message}</span>
        )}
      </div>

      <button type="submit">Ajouter une dépense</button>
    </form>
  );
}