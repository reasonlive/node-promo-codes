import { AppDataSource } from '../config/dataSource';
import { Activation } from '../entities/Activation';
import { PromoCode } from '../entities/PromoCode';
import { isActive } from './promoCodeService';
import { Repository } from "typeorm";

// todo: remove below
const activationRepository: Repository<Activation> = AppDataSource.getRepository(Activation);
const promoCodeRepository: Repository<PromoCode> = AppDataSource.getRepository(PromoCode);

/**
 * Activate promo code
 * @param code
 * @param email
 * @return Promise<Activation>
 */
export const activate = async (code: string, email: string): Promise<Activation> => {
  // create pessimistic_write transaction
  return await AppDataSource.transaction(async (transactionalEntityManager) => {
    const promoCode = await transactionalEntityManager.findOne(PromoCode, {
      where: { code },
      lock: { mode: 'pessimistic_write' },
    });

    if (!promoCode) {
      throw { status: 404, message: 'Promo code not found' };
    }

    if (!isActive(promoCode)) {
      throw { status: 400, message: 'Promo code is expired or has reached its usage limit' };
    }

    const existingActivation = await transactionalEntityManager.findOne(Activation, {
      where: { email, promoCodeId: promoCode.id },
    });

    if (existingActivation) {
      throw { status: 400, message: 'This email has already activated this promo code' };
    }

    // increment promoCode uses
    promoCode.currentUses += 1;
    await transactionalEntityManager.save(promoCode);

    // create activation record
    const activation = transactionalEntityManager.create(Activation, {
      email,
      promoCodeId: promoCode.id,
    });

    return await transactionalEntityManager.save(activation);
  });
};