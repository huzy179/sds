import { PrismaClient } from '@prisma/client';
import { faker } from '@faker-js/faker';

const prisma = new PrismaClient();

async function main() {
  console.log('Start seeding...');

  // 1. Seed Instructors
  console.log('Seeding Instructors...');
  for (let i = 0; i < 100; i++) {
    await prisma.instructor.create({
      data: {
        name: faker.person.fullName(),
        teachingStyle: faker.helpers.arrayElement(['Relaxed', 'Strict', 'Supportive', 'Technical']),
        avgRating: faker.number.float({ min: 1, max: 5, fractionDigits: 1 }),
      },
    });
  }

  // 2. Seed Learners
  console.log('Seeding Learners...');
  for (let i = 0; i < 100; i++) {
    await prisma.learner.create({
      data: {
        name: faker.person.fullName(),
        trainingStage: faker.helpers.arrayElement(['Beginner', 'Intermediate', 'Advanced', 'Test Ready']),
      },
    });
  }

  // 3. Seed TrainingSessions
  // We need existing instructors to create sessions
  const instructors = await prisma.instructor.findMany();
  console.log('Seeding TrainingSessions...');
  
  for (let i = 0; i < 100; i++) {
    const instructor = faker.helpers.arrayElement(instructors) as any;
    const startTime = faker.date.future();
    const endTime = new Date(startTime.getTime() + 60 * 60 * 1000); // 1 hour later

    await prisma.trainingSession.create({
      data: {
        instructorId: instructor.id,
        startTime: startTime,
        endTime: endTime,
        maxLearners: 3,
        currentLearners: faker.number.int({ min: 0, max: 3 }),
        status: faker.helpers.arrayElement(['Available', 'Full', 'Cancelled']),
      },
    });
  }

  // 4. Seed Bookings
  // We need existing sessions and learners
  const sessions = await prisma.trainingSession.findMany();
  const learners = await prisma.learner.findMany();
  console.log('Seeding Bookings...');

  for (let i = 0; i < 100; i++) {
    const session = faker.helpers.arrayElement(sessions) as any;
    const learner = faker.helpers.arrayElement(learners) as any;

    await prisma.booking.create({
      data: {
        sessionId: session.id,
        learnerId: learner.id,
        status: faker.helpers.arrayElement(['Confirmed', 'Pending', 'Cancelled']),
      },
    });
  }

  console.log('Seeding finished.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
