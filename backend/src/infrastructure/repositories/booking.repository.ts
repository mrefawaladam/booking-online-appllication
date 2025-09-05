import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Booking } from '../../domain/entities/booking.entity';
import { BookingRepositoryPort } from '../../domain/ports/booking.repository.port';
import { BaseRepository } from './base.repository';

@Injectable()
export class BookingRepository
  extends BaseRepository<Booking>
  implements BookingRepositoryPort
{
  constructor(
    @InjectRepository(Booking)
    private readonly bookingRepository: Repository<Booking>,
  ) {
    super(bookingRepository);
  }

  async findByUserId(userId: number): Promise<Booking[]> {
    return await this.bookingRepository.find({ where: { user_id: userId } });
  }

  async findByProviderId(providerId: number): Promise<Booking[]> {
    return await this.bookingRepository.find({
      where: { provider_id: providerId },
    });
  }

  async findByDateRange(startDate: Date, endDate: Date): Promise<Booking[]> {
    return await this.bookingRepository
      .createQueryBuilder('booking')
      .where('booking.booking_time BETWEEN :startDate AND :endDate', {
        startDate,
        endDate,
      })
      .getMany();
  }
}
