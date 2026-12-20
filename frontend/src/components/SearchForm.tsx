import { useState, type FormEvent } from 'react';
import useUsers from '../hooks/useUsers';
import useCategories from '../hooks/useCategories';

interface SearchFormProps {
  onSearch: (amount: string, payerId: string, categoryId: string) => void;
}

export function SearchForm({ onSearch }: SearchFormProps) {
  const [amount, setAmount] = useState('');
  const [payerId, setPayerId] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const { users } = useUsers();
  const { categories } = useCategories();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSearch(amount, payerId, categoryId);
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