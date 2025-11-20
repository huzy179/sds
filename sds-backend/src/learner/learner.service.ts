import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class LearnerService {
  constructor(private prisma: PrismaService) {}

  async login(id: number) {
    const learner = await this.prisma.learner.findUnique({
      where: { id },
    });

    if (!learner) {
      throw new NotFoundException(`Learner with ID ${id} not found.`);
    }

    return learner;
  }
}
