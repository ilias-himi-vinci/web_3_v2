import { db } from './db.ts';

const categoriesToSeed = [
  { name: 'Courses', color: '#22c55e' },
  { name: 'Restaurant', color: '#f97316' },
  { name: 'Transport', color: '#3b82f6' },
  { name: 'Loisirs', color: '#a855f7' },
  { name: 'Logement', color: '#ef4444' },
];

const main = async () => {
  for (const cat of categoriesToSeed) {
    const existing = await db.orm.public.Category.where({ name: cat.name }).first();
    if (!existing) {
      await db.orm.public.Category.create(cat);
      console.log(`Catégorie ajoutée : ${cat.name}`);
    } else {
      console.log(`Catégorie déjà présente : ${cat.name}`);
    }
  }
  process.exit(0);
};

main().catch((err) => {
  console.error(err);
  process.exit(1);
});