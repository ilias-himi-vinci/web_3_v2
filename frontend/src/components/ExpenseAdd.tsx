import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import type { NewExpense } from '../types/Expense';
import useCategories from '../hooks/useCategories';

// 1. On définit les règles de validation avec Zod (payerId numérique)
const expenseSchema = z.object({
  payerId: z.coerce
    .number({ message: 'Le payeur est requis' })
    .int()
    .positive('Le payeur est invalide'),
  date: z.string().min(1, 'La date est requise'),
  description: z.string().min(1, 'La description est requise'),
  amount: z.coerce
    .number({ message: 'Le montant doit être un nombre' })
    .positive('Le montant doit être strictement positif'),
  categoryId: z.coerce
    .number({ message: 'La catégorie est requise' })
    .int()
    .positive('Veuillez choisir une catégorie'),
});

// Type déduit automatiquement du schéma Zod
type ExpenseFormData = z.infer<typeof expenseSchema>;

interface ExpenseAddProps {
  addExpense: (newExpense: NewExpense) => Promise<void>;
}

export function ExpenseAdd({ addExpense }: ExpenseAddProps) {
  const { categories } = useCategories();
  
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(expenseSchema),
    defaultValues: {
      payerId: 1,
      date: new Date().toISOString().split('T')[0],
      description: '',
    },
  });

  const onSubmit = async (data: ExpenseFormData) => {
    await addExpense(data); // data.payerId et data.amount sont convertis en nombres !
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div>
        <label htmlFor="payerId">Payeur :</label>
        <select id="payerId" {...register('payerId')}>
          <option value="1">Alice</option>
          <option value="2">Bob</option>
        </select>
        {errors.payerId && (
          <span style={{ color: 'red' }}>{errors.payerId.message}</span>
        )}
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

      <div>
        <label htmlFor="categoryId">Catégorie :</label>
        <select id="categoryId" {...register('categoryId')}>
          <option value="">-- Choisir une catégorie --</option>
          {categories.map((cat) => (
            <option key={cat.id} value={String(cat.id)}>
              {cat.name}
            </option>
          ))}
        </select>
        {errors.categoryId && (
          <span style={{ color: 'red' }}>{errors.categoryId.message}</span>
        )}
      </div>

      <button type="submit">Ajouter une dépense</button>
    </form>
  );
}