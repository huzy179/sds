// file: src/booking/dto/create-booking.dto.ts
import { IsDateString, IsInt, IsNotEmpty } from 'class-validator';

export class CreateBookingDto {
  @IsNotEmpty()
  @IsInt()
  learnerId: number; // ID của học viên đặt lịch

  @IsNotEmpty()
  @IsDateString()
  startTime: string; // Thời gian bắt đầu buổi học (ISO 8601 string)
}
