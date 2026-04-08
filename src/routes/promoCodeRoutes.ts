import { Router } from 'express';
import * as promoCodeController from '../controllers/promoCodeController';
import { promoCodeValidation, promoCodeUpdateValidation, validate } from '../middleware/validation';

const router = Router();

router.get('/', promoCodeController.listPromoCodes);
router.get('/:id', promoCodeController.getPromoCode);
router.post('/', promoCodeValidation, validate, promoCodeController.createPromoCode);
router.put('/:id', promoCodeUpdateValidation, validate, promoCodeController.updatePromoCode);
router.delete('/:id', promoCodeController.deletePromoCode);

export default router;