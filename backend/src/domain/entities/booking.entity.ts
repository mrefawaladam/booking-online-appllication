import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  OneToMany,
  JoinColumn,
} from 'typeorm';
import { User } from './user.entity';
import { Provider } from './provider.entity';
import { Service } from './service.entity';
import { Resource } from './resource.entity';
import { ResourceAvailability } from './resource-availability.entity';
import { Payment } from './payment.entity';
import { Review } from './review.entity';

export enum BookingStatus {
  PENDING = 'pending',
  CONFIRMED = 'confirmed',
  COMPLETED = 'completed',
  CANCELED = 'canceled',
}

export enum PaymentStatus {
  PENDING = 'pending',
  PAID = 'paid',
  FAILED = 'failed',
}

@Entity('bookings')
export class Booking {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'integer' })
  user_id: number;

  @Column({ type: 'integer' })
  provider_id: number;

  @Column({ type: 'integer' })
  service_id: number;

  @Column({ type: 'integer' })
  resource_id: number;

  @Column({ type: 'integer' })
  availability_id: number;

  @Column({ type: 'timestamp' })
  booking_time: Date;

  @Column({
    type: 'enum',
    enum: BookingStatus,
    default: BookingStatus.PENDING,
  })
  status: BookingStatus;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  total_price: number;

  @Column({
    type: 'enum',
    enum: PaymentStatus,
    default: PaymentStatus.PENDING,
  })
  payment_status: PaymentStatus;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  // Relations
  @ManyToOne(() => User, (user) => user.bookings)
  @JoinColumn({ name: 'user_id' })
  user: User;

  @ManyToOne(() => Provider, (provider) => provider.bookings)
  @JoinColumn({ name: 'provider_id' })
  provider: Provider;

  @ManyToOne(() => Service, (service) => service.bookings)
  @JoinColumn({ name: 'service_id' })
  service: Service;

  @ManyToOne(() => Resource, (resource) => resource.bookings)
  @JoinColumn({ name: 'resource_id' })
  resource: Resource;

  @ManyToOne(
    () => ResourceAvailability,
    (availability) => availability.bookings,
  )
  @JoinColumn({ name: 'availability_id' })
  availability: ResourceAvailability;

  @OneToMany(() => Payment, (payment) => payment.booking)
  payments: Payment[];

  @OneToMany(() => Review, (review) => review.booking)
  reviews: Review[];
}
