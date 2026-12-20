import { useState } from 'react';
import useExpenses from '../hooks/useExpenses';
import ExpenseItem from '../components/ExpenseItem';
import ExpenseSorter from '../components/ExpenseSorter';
import { sortByDateDesc, type SortComparator } from '../utils/sortComparators';
import { ExpenseAdd } from '../components/ExpenseAdd';
import { SearchForm } from '../components/SearchForm';

const Home = () => {
  const { expenses, loading, error, fetchExpenses, addExpense, resetExpenses } = useExpenses();
  const [resetMessage, setResetMessage] = useState<string | null>(null);

  // ⚠️ Note le () => devant sortByDateDesc pour éviter que React n'exécute la fonction !
  const [sortComparator, setSortComparator] = useState<SortComparator>(() => sortByDateDesc);

  const handleReset = async () => {
    await resetExpenses();
    setResetMessage('Les données ont été réinitialisées !');
    setTimeout(() => setResetMessage(null), 3000);
  };

  const handleSortChange = (newComparator: SortComparator) => {
    // ⚠️ Même règle ici : () => newComparator
    setSortComparator(() => newComparator);
  };



  const handleSearch = async ( amount: string,payerId: string,categoryId: string) => {
    await fetchExpenses(amount, payerId, categoryId);
  };

  if (loading) return <p>Chargement des dépenses...</p>;
  if (error) return <p style={{ color: 'red' }}>Erreur : {error}</p>;

  // On copie le tableau avec [...expenses] avant de le trier
  const sortedExpenses = [...expenses].sort(sortComparator);

  return (
    <div>
      <h1>Page des dépenses</h1>

      <div style={{ display: 'flex', gap: '10px', marginBottom: '16px' }}>
        <ExpenseAdd addExpense={addExpense} />
        <button onClick={handleReset}>Reset Data</button>
        <ExpenseSorter onSortChange={handleSortChange} />
        <SearchForm onSearch={handleSearch} />
      </div>

      {resetMessage && <p style={{ color: 'green' }}>{resetMessage}</p>}

      {sortedExpenses.map((expense) => (
        <ExpenseItem key={expense.id} expense={expense} />
      ))}
    </div>
  );
};

export default Home;