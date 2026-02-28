import { Router } from 'express';

const router = Router();

router.get('/', (req, res) => {
    res.json({ message: 'RESTART_SUCCESS_V1' });
});

export default router;
