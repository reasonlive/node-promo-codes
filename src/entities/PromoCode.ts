import {Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToMany, Index} from 'typeorm';
import { Activation } from './Activation';

@Entity('promo_codes')
@Index(['code'], { unique: true })
export class PromoCode {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true, length: 50 })
  code: string;

  @Column({ type: 'decimal', precision: 5, scale: 2, comment: 'Discount percentage (0-100)' })
  discount: number;

  @Column({ name: 'usage_limit', type: 'int' })
  usageLimit: number;

  @Column({ name: 'current_uses', type: 'int', default: 0 })
  currentUses: number;

  @Column({ name: 'expires_at', type: 'timestamp' })
  expiresAt: Date;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @OneToMany(() => Activation, (activation) => activation.promoCode)
  activations: Activation[];
}