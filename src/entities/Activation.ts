import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
  Index
} from 'typeorm';
import { PromoCode } from './PromoCode';

@Entity('activations')
@Index(['email', 'promoCodeId'], { unique: true })
export class Activation {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 255 })
  @Index()
  email: string;

  @Column({ name: 'promo_code_id' })
  promoCodeId: string;

  @CreateDateColumn({ name: 'activated_at' })
  activatedAt: Date;

  @ManyToOne(() => PromoCode, (promoCode) => promoCode.activations, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'promo_code_id' })
  promoCode: PromoCode;
}