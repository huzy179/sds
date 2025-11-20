import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import OpenAI from 'openai';

@Injectable()
export class RecommendationService {
  private openai: OpenAI;

  constructor(private prisma: PrismaService) {
    this.openai = new OpenAI({
      baseURL: 'https://openrouter.ai/api/v1',
      apiKey: process.env.OPENROUTER_API_KEY || 'sk-or-...',
      dangerouslyAllowBrowser: false,
    });
  }

  async getRecommendation(learnerId: number) {
    const learner = await this.prisma.learner.findUnique({
      where: { id: learnerId },
      include: {
        bookings: {
          include: { session: true },
          orderBy: { session: { startTime: 'desc' } },
          take: 5,
        },
      },
    });

    if (!learner) {
      return 'Không tìm thấy thông tin học viên.';
    }

    const historySummary = learner.bookings
      .map(
        (b) =>
          `- ${b.session.startTime.toISOString().split('T')[0]}: ${b.status}`,
      )
      .join('\n');

    const prompt = `
      Bạn là một chuyên gia tư vấn đào tạo lái xe thông minh.
      Học viên tên là ${learner.name}, đang ở giai đoạn đào tạo: "${learner.trainingStage}".
      Lịch sử học gần đây:
      ${historySummary || 'Chưa có lịch sử học.'}

      Dựa trên thông tin trên, hãy đưa ra lời khuyên ngắn gọn (dưới 100 từ) về lộ trình học tiếp theo hoặc những điểm cần lưu ý để họ tiến bộ nhanh hơn.
      Hãy trả lời bằng tiếng Việt, giọng văn khuyến khích và chuyên nghiệp.
    `;

    try {
      const completion = await this.openai.chat.completions.create({
        model: 'google/gemini-2.0-flash-001',
        messages: [
          { role: 'system', content: 'Bạn là trợ lý ảo hỗ trợ học lái xe.' },
          { role: 'user', content: prompt },
        ],
      });

      return (
        completion.choices[0]?.message?.content ||
        'Không thể tạo gợi ý lúc này.'
      );
    } catch (error) {
      console.error('OpenRouter Error:', error);
      return 'Xin lỗi, hệ thống tư vấn AI đang bận. Vui lòng thử lại sau. (Hãy đảm bảo bạn đã cấu hình OPENROUTER_API_KEY)';
    }
  }
}
