import { AppDataSource } from '../config/dataSource';
import { PromoCode } from '../entities/PromoCode';
import { Repository } from "typeorm";

const promoCodeRepository: Repository<PromoCode> = AppDataSource.getRepository(PromoCode);

export const getAll = async (): Promise<PromoCode[]> => {
  return await promoCodeRepository.find();
};

export const getById = async (id: string): Promise<PromoCode | null> => {
  return await promoCodeRepository.findOneBy({ id });
};

export const getByCode = async (code: string): Promise<PromoCode | null> => {
  return await promoCodeRepository.findOneBy({ code });
};

export const create = async (data: Partial<PromoCode>): Promise<PromoCode> => {
  if (data.expiresAt && new Date(data.expiresAt) <= new Date()) {
    throw { status: 400, message: 'Expiration date must be in the future' };
  }

  const promoCode = promoCodeRepository.create(data);

  return await promoCodeRepository.save(promoCode);
};

export const update = async (id: string, data: Partial<PromoCode>): Promise<PromoCode | null> => {
  if (data.expiresAt && new Date(data.expiresAt) <= new Date()) {
    throw { status: 400, message: 'Expiration date must be in the future' };
  }

  await promoCodeRepository.update(id, data);

  return await getById(id);
};

export const deletePromoCode = async (id: string): Promise<boolean> => {
  const result = await promoCodeRepository.delete(id);
  return result.affected !== 0;
};

export const isActive = (promoCode: PromoCode): boolean => {
  return promoCode.currentUses < promoCode.usageLimit && new Date() < promoCode.expiresAt;
};