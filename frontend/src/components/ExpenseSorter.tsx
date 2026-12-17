import {
  sortByDateDesc,
  sortByDateAsc,
  sortByAmountDesc,
  sortByAmountAsc,
  type SortComparator,
} from '../utils/sortComparators';

interface ExpenseSorterProps {
  onSortChange: (comparator: SortComparator) => void;
}

const ExpenseSorter = ({ onSortChange }: ExpenseSorterProps) => {
  const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;

    if (value === 'date-desc') onSortChange(sortByDateDesc);
    else if (value === 'date-asc') onSortChange(sortByDateAsc);
    else if (value === 'amount-desc') onSortChange(sortByAmountDesc);
    else if (value === 'amount-asc') onSortChange(sortByAmountAsc);
  };

  return (
    <select onChange={handleSelectChange} defaultValue="date-desc" style={{ padding: '8px' }}>
      <option value="date-desc">Date (plus récent)</option>
      <option value="date-asc">Date (plus ancien)</option>
      <option value="amount-desc">Montant (plus élevé)</option>
      <option value="amount-asc">Montant (moins élevé)</option>
    </select>
  );
};

export default ExpenseSorter;