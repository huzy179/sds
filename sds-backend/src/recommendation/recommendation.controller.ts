import { Controller, Get, Param } from '@nestjs/common';
import { RecommendationService } from './recommendation.service';

@Controller('recommendations')
export class RecommendationController {
  constructor(private readonly recommendationService: RecommendationService) {}

  @Get(':learnerId')
  async getRecommendation(@Param('learnerId') learnerId: string) {
    const advice = await this.recommendationService.getRecommendation(
      Number(learnerId),
    );
    return { advice };
  }
}
