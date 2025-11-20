import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { BookingModule } from './booking/booking.module';
import { PrismaModule } from './prisma/prisma.module';
import { LearnerModule } from './learner/learner.module';
import { RecommendationModule } from './recommendation/recommendation.module';

@Module({
  imports: [BookingModule, PrismaModule, LearnerModule, RecommendationModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
