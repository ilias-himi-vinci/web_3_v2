import { Router } from 'express';
import { getAllCategories } from '../services/categories.service.ts';

const router = Router();

router.get('/categories', async (_req, res) => {
  try {
    const categories = await getAllCategories();
    res.json(categories);
  } catch (error) {
    console.error(error instanceof Error ? error.message : error);
    res.status(500).json({ error: 'Erreur lors de la récupération des catégories' });
  }
});

export default router;