import { IsNumber, IsDateString, IsPositive } from 'class-validator';

export class CreateBookingDto {
  @IsNumber()
  @IsPositive()
  userId: number;

  @IsNumber()
  @IsPositive()
  providerId: number;

  @IsNumber()
  @IsPositive()
  serviceId: number;

  @IsNumber()
  @IsPositive()
  resourceId: number;

  @IsNumber()
  @IsPositive()
  availabilityId: number;

  @IsDateString()
  bookingTime: string;
}
