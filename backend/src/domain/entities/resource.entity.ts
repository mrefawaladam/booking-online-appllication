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
import { Provider } from './provider.entity';
import { ResourceAvailability } from './resource-availability.entity';
import { Booking } from './booking.entity';

export enum ResourceType {
  BARBER = 'barber',
  ITEM = 'item',
  CONSULTANT = 'consultant',
}

@Entity('resources')
export class Resource {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'integer' })
  provider_id: number;

  @Column({
    type: 'enum',
    enum: ResourceType,
  })
  type: ResourceType;

  @Column({ type: 'varchar', length: 255 })
  name: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({ type: 'integer' })
  capacity: number;

  @Column({ type: 'boolean', default: true })
  is_active: boolean;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  // Relations
  @ManyToOne(() => Provider, (provider) => provider.resources)
  @JoinColumn({ name: 'provider_id' })
  provider: Provider;

  @OneToMany(
    () => ResourceAvailability,
    (availability) => availability.resource,
  )
  availabilities: ResourceAvailability[];

  @OneToMany(() => Booking, (booking) => booking.resource)
  bookings: Booking[];
}
