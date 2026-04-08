import { Request, Response, NextFunction } from 'express';
import * as activationService from '../services/activationService';

export const activatePromoCode = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { code } = req.params;
    const { email } = req.body;
    const activation = await activationService.activate(code, email);
    res.status(201).json({ message: 'Promo code activated successfully', activation });
  } catch (err) {
    next(err);
  }
};