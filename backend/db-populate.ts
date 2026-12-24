import bcrypt from 'bcrypt';
import { db } from './src/prisma/db.ts';

async function main() {
  const passwordHash = await bcrypt.hash('topsecret', 10);

  // 1. Créer les utilisateurs
  const alice = await db.orm.public.User.create({
    name: 'Alice',
    email: 'alice@example.com',
    bankAccount: 'BE68 5390 0754 7034',
    passwordHash,
  });

  const bob = await db.orm.public.User.create({
    name: 'Bob',
    email: 'bob@example.com',
    passwordHash,
  });

  const charlie = await db.orm.public.User.create({
    name: 'Charlie',
    email: 'charlie@example.com',
    bankAccount: 'BE12 3456 7890 1234',
    passwordHash,
  });

  // 2. Créer les dépenses (avec payerId) et leurs participations
  const expense1 = await db.orm.public.Expense.create({
    description: 'Example expense #1 from Alice',
    payerId: alice.id,
    amount: 25.5,
  });

  const expense2 = await db.orm.public.Expense.create({
    description: 'Example expense #2 from Bob',
    payerId: bob.id,
    amount: 35,
  });

  const expense3 = await db.orm.public.Expense.create({
    description: 'Example expense #3 from Alice',
    payerId: alice.id,
    amount: 2,
  });

  // Remplir la table de jointure Participations
  await db.orm.public.Participations.create({ expenseId: expense1.id, userId: alice.id });
  await db.orm.public.Participations.create({ expenseId: expense1.id, userId: bob.id });

  await db.orm.public.Participations.create({ expenseId: expense2.id, userId: alice.id });
  await db.orm.public.Participations.create({ expenseId: expense2.id, userId: bob.id });
  await db.orm.public.Participations.create({ expenseId: expense2.id, userId: charlie.id });

  await db.orm.public.Participations.create({ expenseId: expense3.id, userId: alice.id });
  await db.orm.public.Participations.create({ expenseId: expense3.id, userId: charlie.id });

  // 3. Créer quelques transferts (remboursements)
  await db.orm.public.Transfer.create({
    amount: 12.75,
    sourceId: bob.id,
    targetId: alice.id,
  });

  await db.orm.public.Transfer.create({
    amount: 10,
    sourceId: charlie.id,
    targetId: bob.id,
  });

  console.log('Données insérées avec succès !');
}

main()
  .then(() => process.exit(0))
  .catch((e) => {
    console.error(e);
    process.exit(1);
  });