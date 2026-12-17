import type { Expense } from "../types/Expense";

interface ExpenseAddProps {
  addExpense: (expense: Expense) => void;
}

const ExpenseAdd = ({ addExpense }: ExpenseAddProps) => {

  const handleAddClicl = () => {
    const id = Date.now().toString();
    const newExpense: Expense = {
      id,
      date: new Date().toISOString().split('T')[0],
      description: `New expense ${id}`,
      payer: Math.random() < 0.5 ? 'Alice' : 'Bob',
      amount: Math.round(Math.random() * 10000) / 100,
    };
    addExpense(newExpense);
  } 

    return (
        <div>
            <button onClick={handleAddClicl}>Ajouter une dépense</button>
        </div>
    );
}


export default ExpenseAdd;