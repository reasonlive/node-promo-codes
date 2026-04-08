import { body, param, validationResult } from 'express-validator';
import { Request, Response, NextFunction } from 'express';

export const validate = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    res.status(400).json({ errors: errors.array() });
    return;
  }
  next();
};

// check that date must be greater than now
const isFutureDate = (value: string) => {
  const date = new Date(value);
  if (isNaN(date.getTime())) {
    throw new Error('Invalid date format');
  }
  if (date <= new Date()) {
    throw new Error('Expiration date must be in the future');
  }
  return true;
};

export const promoCodeValidation = [
  body('code').trim().isLength({ min: 3, max: 50 }).withMessage('Code must be 3-50 characters'),
  body('discount').isFloat({ min: 0, max: 100 }).withMessage('Discount must be between 0 and 100'),
  body('usageLimit').isInt({ min: 1 }).withMessage('Usage limit must be at least 1'),
  body('expiresAt')
    .isISO8601().withMessage('Invalid date format (ISO8601)')
    .custom(isFutureDate).withMessage('Expiration date must be in the future'),
];

export const promoCodeUpdateValidation = [
  body('code').optional().trim().isLength({ min: 3, max: 50 }).withMessage('Code must be 3-50 characters'),
  body('discount').optional().isFloat({ min: 0, max: 100 }).withMessage('Discount must be between 0 and 100'),
  body('usageLimit').optional().isInt({ min: 1 }).withMessage('Usage limit must be at least 1'),
  body('expiresAt')
    .optional()
    .isISO8601().withMessage('Invalid date format (ISO8601)')
    .custom(isFutureDate).withMessage('Expiration date must be in the future'),
];

export const activationValidation = [
  body('email').isEmail().normalizeEmail().withMessage('Valid email required'),
  param('code').trim().notEmpty().withMessage('Promo code required'),
];