import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { LearnerService } from './learner.service';

@Controller('learners')
export class LearnerController {
  constructor(private readonly learnerService: LearnerService) {}

  @Post('login')
  @HttpCode(HttpStatus.OK)
  async login(@Body('id') id: number) {
    // Ensure id is a number (NestJS might receive it as string if not validated)
    const numericId = Number(id);
    return this.learnerService.login(numericId);
  }
}
