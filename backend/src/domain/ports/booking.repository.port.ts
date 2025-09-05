import { Booking } from '../entities/booking.entity';

export interface BookingRepositoryPort {
  findById(id: number): Promise<Booking | null>;
  save(booking: Booking): Promise<Booking>;
  update(id: number, booking: Partial<Booking>): Promise<Booking>;
  delete(id: number): Promise<void>;
  findByUserId(userId: number): Promise<Booking[]>;
  findByProviderId(providerId: number): Promise<Booking[]>;
  findByDateRange(startDate: Date, endDate: Date): Promise<Booking[]>;
}
