import { Router } from 'express';
import { getAllUsers } from '../services/users.service.ts';

const router = Router();

router.get('/users', async (_req, res) => {
  try {
    const users = await getAllUsers();
    res.json(users);
  } catch (error) {
    console.error(error instanceof Error ? error.message : error);
    res.status(500).json({ error: 'Erreur lors de la récupération des utilisateurs' });
  }
});

export default router;