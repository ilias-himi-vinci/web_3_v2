import { db } from './src/prisma/db.ts';

const expensesToInsert = [
  {
    description: 'Example expense #1 from Alice',
    payer: 'Alice',
    amount: 25.5,
  },
  {
    description: 'Example expense #2 from Bob',
    payer: 'Bob',
    amount: 35,
  },
  {
    description: 'Example expense #3 from Alice',
    payer: 'Alice',
    amount: 2,
  },
];

async function main() {
  for (const expense of expensesToInsert) {
    await db.orm.public.Expense.create(expense);
  }

  console.log('Données insérées avec succès !');
}

main()
  .then(() => process.exit(0))
  .catch((e) => {
    console.error(e);
    process.exit(1);
  });