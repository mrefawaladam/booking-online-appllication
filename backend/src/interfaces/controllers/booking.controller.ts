import {
  Controller,
  Post,
  Body,
  Get,
  Param,
  ParseIntPipe,
  Inject,
  UseGuards,
} from '@nestjs/common';
import {
  CreateBookingUseCase,
  CreateBookingCommand,
} from '../../application/use-cases/booking/create-booking.use-case';
import { CreateBookingDto } from '../dto/create-booking.dto';
import { BookingRepositoryPort } from '../../domain/ports/booking.repository.port';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { ApiResponse } from '../../common/dto/api-response.dto';

@Controller('bookings')
export class BookingController {
  constructor(
    private readonly createBookingUseCase: CreateBookingUseCase,
    @Inject('BookingRepositoryPort')
    private readonly bookingRepository: BookingRepositoryPort,
  ) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  async createBooking(
    @Body() createBookingDto: CreateBookingDto,
  ): Promise<ApiResponse> {
    const command: CreateBookingCommand = {
      userId: createBookingDto.userId,
      providerId: createBookingDto.providerId,
      serviceId: createBookingDto.serviceId,
      resourceId: createBookingDto.resourceId,
      availabilityId: createBookingDto.availabilityId,
      bookingTime: new Date(createBookingDto.bookingTime),
    };

    const result = await this.createBookingUseCase.execute(command);
    return ApiResponse.success(result, 'Booking created successfully');
  }

  @UseGuards(JwtAuthGuard)
  @Get(':id')
  async getBooking(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<ApiResponse> {
    const booking = await this.bookingRepository.findById(id);
    if (!booking) {
      return ApiResponse.error('Booking not found');
    }
    return ApiResponse.success(booking, 'Booking retrieved successfully');
  }

  @UseGuards(JwtAuthGuard)
  @Get('user/:userId')
  async getUserBookings(
    @Param('userId', ParseIntPipe) userId: number,
  ): Promise<ApiResponse> {
    const bookings = await this.bookingRepository.findByUserId(userId);
    return ApiResponse.success(
      bookings,
      'User bookings retrieved successfully',
    );
  }
}
