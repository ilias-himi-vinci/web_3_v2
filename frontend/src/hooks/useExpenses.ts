import { useState, useEffect } from 'react';
import type { Expense, NewExpense } from '../types/Expense';

const host = import.meta.env.VITE_API_URL || '';

const useExpenses = () => {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // 1. Fonction pour récupérer la liste depuis le backend
  const fetchExpenses = async (
  amount?: string,
  payerId?: string,
  categoryId?: string
) => {
  try {
    setLoading(true);
    setError(null);

    const params = new URLSearchParams();
    if (amount) params.append('amount', amount);
    if (payerId) params.append('payerId', payerId);
    if (categoryId) params.append('categoryId', categoryId);

    const queryString = params.toString();
    const url = queryString
      ? `${host}/api/expenses?${queryString}`
      : `${host}/api/expenses`;

    const response = await fetch(url);
    if (!response.ok) {
      throw new Error('Erreur lors du chargement des dépenses');
    }
    const data = await response.json();
    setExpenses(data);
  } catch (err) {
    setError(err instanceof Error ? err.message : 'Erreur inconnue');
  } finally {
    setLoading(false);
  }
};

  // Se lance automatiquement une seule fois au chargement de la page
  useEffect(() => {
    fetchExpenses();
  }, []);

  // 2. Fonction pour envoyer une nouvelle dépense au backend (POST)
  const addExpense = async (newExpense: NewExpense) => {
    try {
      setError(null);
      const response = await fetch(`${host}/api/expenses`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newExpense),
      });
      if (!response.ok) {
        throw new Error("Erreur lors de l'ajout de la dépense");
      }
      // On recharge la liste depuis le serveur pour être synchro
      await fetchExpenses();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur inconnue');
    }
  };

  // 3. Fonction pour réinitialiser les données côté backend (POST)
  const resetExpenses = async () => {
    try {
      setError(null);
      const response = await fetch(`${host}/api/expenses/reset`, {
        method: 'POST',
      });
      if (!response.ok) {
        throw new Error('Erreur lors de la réinitialisation');
      }
      await fetchExpenses();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur inconnue');
    }
  };

  return { expenses, loading, error, addExpense, resetExpenses, fetchExpenses };
};

export default useExpenses;