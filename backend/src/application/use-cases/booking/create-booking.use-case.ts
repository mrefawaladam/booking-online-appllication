import { Injectable, Inject } from '@nestjs/common';
import { BookingRepositoryPort } from '../../../domain/ports/booking.repository.port';
import { UserRepositoryPort } from '../../../domain/ports/user.repository.port';
import { ProviderRepositoryPort } from '../../../domain/ports/provider.repository.port';
import { BookingDomainService } from '../../../domain/services/booking-domain.service';
import {
  Booking,
  BookingStatus,
  PaymentStatus,
} from '../../../domain/entities/booking.entity';
// import { Money } from '../../../domain/value-objects/money.vo';

export interface CreateBookingCommand {
  userId: number;
  providerId: number;
  serviceId: number;
  resourceId: number;
  availabilityId: number;
  bookingTime: Date;
}

export interface CreateBookingResult {
  id: number;
  userId: number;
  providerId: number;
  serviceId: number;
  resourceId: number;
  availabilityId: number;
  bookingTime: Date;
  status: string;
  totalPrice: number;
  paymentStatus: string;
  created_at: Date;
}

@Injectable()
export class CreateBookingUseCase {
  constructor(
    @Inject('BookingRepositoryPort')
    private readonly bookingRepository: BookingRepositoryPort,
    @Inject('UserRepositoryPort')
    private readonly userRepository: UserRepositoryPort,
    @Inject('ProviderRepositoryPort')
    private readonly providerRepository: ProviderRepositoryPort,
    private readonly bookingDomainService: BookingDomainService,
  ) {}

  async execute(command: CreateBookingCommand): Promise<CreateBookingResult> {
    // Validate user exists
    const user = await this.userRepository.findById(command.userId);
    if (!user) {
      throw new Error('User not found');
    }

    // Validate provider exists
    const provider = await this.providerRepository.findById(command.providerId);
    if (!provider) {
      throw new Error('Provider not found');
    }

    // Create booking entity
    const booking = new Booking();
    booking.user_id = command.userId;
    booking.provider_id = command.providerId;
    booking.service_id = command.serviceId;
    booking.resource_id = command.resourceId;
    booking.availability_id = command.availabilityId;
    booking.booking_time = command.bookingTime;
    booking.status = BookingStatus.PENDING;
    booking.total_price = 0; // Will be calculated by domain service
    booking.payment_status = PaymentStatus.PENDING;

    // Save booking
    const savedBooking = await this.bookingRepository.save(booking);

    return {
      id: savedBooking.id,
      userId: savedBooking.user_id,
      providerId: savedBooking.provider_id,
      serviceId: savedBooking.service_id,
      resourceId: savedBooking.resource_id,
      availabilityId: savedBooking.availability_id,
      bookingTime: savedBooking.booking_time,
      status: savedBooking.status,
      totalPrice: savedBooking.total_price,
      paymentStatus: savedBooking.payment_status,
      created_at: savedBooking.created_at,
    };
  }
}
