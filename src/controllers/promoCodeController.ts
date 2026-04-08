import { Request, Response, NextFunction } from 'express';
import * as promoCodeService from '../services/promoCodeService';

export const listPromoCodes = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const promoCodes = await promoCodeService.getAll();
    res.json(promoCodes);
  } catch (err) {
    next(err);
  }
};

export const getPromoCode = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const promoCode = await promoCodeService.getById(id);
    if (!promoCode) {
      res.status(404).json({ error: 'Promo code not found' });
      return;
    }
    res.json(promoCode);
  } catch (err) {
    next(err);
  }
};

export const createPromoCode = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { code, discount, usageLimit, expiresAt } = req.body;
    const existing = await promoCodeService.getByCode(code);
    if (existing) {
      res.status(409).json({ error: 'Promo code already exists' });
      return;
    }
    const newPromoCode = await promoCodeService.create({
      code,
      discount,
      usageLimit,
      expiresAt: new Date(expiresAt),
    });
    res.status(201).json(newPromoCode);
  } catch (err) {
    next(err);
  }
};

export const updatePromoCode = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const { code, discount, usageLimit, expiresAt } = req.body;
    const updated = await promoCodeService.update(id, {
      code,
      discount,
      usageLimit,
      expiresAt: expiresAt ? new Date(expiresAt) : undefined,
    });
    if (!updated) {
      res.status(404).json({ error: 'Promo code not found' });
      return;
    }
    res.json(updated);
  } catch (err) {
    next(err);
  }
};

export const deletePromoCode = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const deleted = await promoCodeService.deletePromoCode(id);
    if (!deleted) {
      res.status(404).json({ error: 'Promo code not found' });
      return;
    }
    res.status(204).send();
  } catch (err) {
    next(err);
  }
};