import { Router } from 'express';
import { getHealth } from './health';

const router = Router();

router.get('/', getHealth);

export default router;
