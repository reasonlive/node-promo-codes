import { Router } from 'express';
import * as activationController from '../controllers/activationController';
import { activationValidation, validate } from '../middleware/validation';

const router = Router();

router.post('/:code/activate', activationValidation, validate, activationController.activatePromoCode);

export default router;