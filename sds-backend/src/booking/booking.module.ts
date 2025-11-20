// file: src/booking/booking.module.ts
import { Module } from '@nestjs/common';
import { BookingController } from './booking.controller';
import { BookingService } from './booking.service';
import { PrismaService } from '../prisma/prisma.service'; // Import Prisma Service

@Module({
  controllers: [BookingController],
  providers: [BookingService, PrismaService], // Cung cấp PrismaService cho Module
})
export class BookingModule {}
