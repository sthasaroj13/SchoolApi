import { Router } from 'express';
import { signup } from '../controller/signup.controller';

const router = Router();

router.post('/', signup);

export default router;