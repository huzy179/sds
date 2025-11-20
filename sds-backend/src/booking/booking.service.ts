// file: src/booking/booking.service.ts
import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBookingDto } from './dto/create-booking.dto';

@Injectable()
export class BookingService {
  constructor(private prisma: PrismaService) {}

  async createBooking(dto: CreateBookingDto) {
    const startTime = new Date(dto.startTime);
    const endTime = new Date(startTime.getTime() + 60 * 60 * 1000);

    const learner = await this.prisma.learner.findUnique({
      where: { id: dto.learnerId },
    });
    if (!learner) {
      throw new NotFoundException(
        `Learner with ID ${dto.learnerId} not found.`,
      );
    }

    let session = await this.prisma.trainingSession.findFirst({
      where: {
        startTime: startTime,
        currentLearners: { lt: 3 },
        status: 'Available',
      },
      orderBy: { currentLearners: 'desc' },
    });

    if (session) {
      session = await this.prisma.trainingSession.update({
        where: { id: session.id },
        data: { currentLearners: { increment: 1 } },
      });
    } else {
      const mockInstructorId = 1;
      const instructor = await this.prisma.instructor.findUnique({
        where: { id: mockInstructorId },
      });
      if (!instructor) {
        throw new BadRequestException(
          'No available instructor found for new session creation.',
        );
      }

      session = await this.prisma.trainingSession.create({
        data: {
          instructorId: mockInstructorId,
          startTime: startTime,
          endTime: endTime,
          currentLearners: 1,
        },
      });
    }

    const newBooking = await this.prisma.booking.create({
      data: {
        sessionId: session.id,
        learnerId: dto.learnerId,
        status: 'Confirmed',
      },
    });

    return newBooking;
  }

  async getLearnerBookings(learnerId: number) {
    return this.prisma.booking.findMany({
      where: { learnerId },
      include: {
        session: {
          include: {
            instructor: true,
          },
        },
      },
      orderBy: {
        session: {
          startTime: 'asc',
        },
      },
    });
  }

  async cancelBooking(bookingId: number) {
    const booking = await this.prisma.booking.findUnique({
      where: { id: bookingId },
      include: { session: true },
    });

    if (!booking) {
      throw new NotFoundException(`Booking with ID ${bookingId} not found.`);
    }

    if (booking.status === 'Cancelled') {
      return booking;
    }

    const updatedBooking = await this.prisma.booking.update({
      where: { id: bookingId },
      data: { status: 'Cancelled' },
    });

    await this.prisma.trainingSession.update({
      where: { id: booking.sessionId },
      data: { currentLearners: { decrement: 1 } },
    });

    return updatedBooking;
  }
}
