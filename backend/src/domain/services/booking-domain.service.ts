import { Booking, BookingStatus } from '../entities/booking.entity';
import { ResourceAvailability } from '../entities/resource-availability.entity';
import { Money } from '../value-objects/money.vo';

export class BookingDomainService {
  /**
   * Validates if a booking can be made for the given availability
   */
  canMakeBooking(
    availability: ResourceAvailability,
    requestedCapacity: number,
  ): boolean {
    return availability.capacity >= requestedCapacity;
  }

  /**
   * Calculates the total price for a booking
   */
  calculateTotalPrice(servicePrice: Money): Money {
    // For now, simple calculation - can be enhanced with complex pricing logic
    return servicePrice;
  }

  /**
   * Validates if a booking can be cancelled
   */
  canCancelBooking(booking: Booking): boolean {
    const now = new Date();
    const bookingTime = new Date(booking.booking_time);
    const hoursUntilBooking =
      (bookingTime.getTime() - now.getTime()) / (1000 * 60 * 60);

    // Can cancel if more than 2 hours before booking time
    return hoursUntilBooking > 2;
  }

  /**
   * Validates if a booking can be confirmed
   */
  canConfirmBooking(booking: Booking): boolean {
    return booking.status === BookingStatus.PENDING;
  }
}
