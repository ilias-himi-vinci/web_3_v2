import { useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router';
import useUsers from '../hooks/useUsers';
import useCategories from '../hooks/useCategories';

export function SearchForm() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [amount, setAmount] = useState(searchParams.get('amount') ?? '');
  const [payerId, setPayerId] = useState(searchParams.get('payerId') ?? '');
  const [categoryId, setCategoryId] = useState(searchParams.get('categoryId') ?? '');

  const { users } = useUsers();
  const { categories } = useCategories();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    const filter: Record<string, string> = {};
    if (amount) filter.amount = amount;
    if (payerId) filter.payerId = payerId;
    if (categoryId) filter.categoryId = categoryId;

    setSearchParams(filter);
  };

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="amount-search">Montant minimum :</label>
      <input
        id="amount-search"
        type="number"
        min="0"
        step="0.01"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        placeholder="Ex: 10"
      />

      <label htmlFor="payer-search">Payeur :</label>
      <select
        id="payer-search"
        value={payerId}
        onChange={(e) => setPayerId(e.target.value)}
      >
        <option value="">-- Tous les utilisateurs --</option>
        {users.map((user) => (
          <option key={user.id} value={String(user.id)}>
            {user.name}
          </option>
        ))}
      </select>

      <label htmlFor="category-search">Catégorie :</label>
      <select
        id="category-search"
        value={categoryId}
        onChange={(e) => setCategoryId(e.target.value)}
      >
        <option value="">-- Toutes les catégories --</option>
        {categories.map((cat) => (
          <option key={cat.id} value={String(cat.id)}>
            {cat.name}
          </option>
        ))}
      </select>

      <button type="submit">Rechercher</button>
    </form>
  );
}