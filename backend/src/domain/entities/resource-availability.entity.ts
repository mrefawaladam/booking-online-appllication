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
import { Resource } from './resource.entity';
import { Booking } from './booking.entity';

@Entity('resource_availability')
export class ResourceAvailability {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'integer' })
  resource_id: number;

  @Column({ type: 'timestamp' })
  start_time: Date;

  @Column({ type: 'timestamp' })
  end_time: Date;

  @Column({ type: 'integer' })
  capacity: number;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  // Relations
  @ManyToOne(() => Resource, (resource) => resource.availabilities)
  @JoinColumn({ name: 'resource_id' })
  resource: Resource;

  @OneToMany(() => Booking, (booking) => booking.availability)
  bookings: Booking[];
}
