// file: src/booking/booking.controller.ts
import { Controller, Post, Body, Get, Patch, Param } from '@nestjs/common';
import { BookingService } from './booking.service';
import { CreateBookingDto } from './dto/create-booking.dto';

@Controller('bookings') // Endpoint sẽ là /api/bookings
export class BookingController {
  constructor(private readonly bookingService: BookingService) {}

  @Post()
  async create(@Body() createBookingDto: CreateBookingDto) {
    // Gọi Service để xử lý logic đặt lịch và phân bổ
    const result = await this.bookingService.createBooking(createBookingDto);
    return {
      message: 'Booking request processed successfully',
      booking: result,
    };
  }

  @Get('learner/:id')
  async getLearnerBookings(@Param('id') id: string) {
    return this.bookingService.getLearnerBookings(Number(id));
  }

  @Patch(':id/cancel')
  async cancelBooking(@Param('id') id: string) {
    return this.bookingService.cancelBooking(Number(id));
  }
}
