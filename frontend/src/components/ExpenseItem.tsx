import type { Expense } from "../types/Expense";

interface ExpenseItemProps {
  expense: Expense;
}

const ExpenseItem = ({ expense }: ExpenseItemProps) => {
  return (
    <div>
      <p>{expense.date}</p>
      <p>{expense.description}</p>
      <p>{expense.payer?.name}</p>
      {expense.category && (
        <span
          style={{
            backgroundColor: expense.category.color,
            color: "#fff",
            padding: "2px 8px",
            borderRadius: "12px",
            fontSize: "0.85em",
          }}
        >
          {expense.category.name}
        </span>
      )}
      <p>${expense.amount}</p>
    </div>
  );
};

export default ExpenseItem;