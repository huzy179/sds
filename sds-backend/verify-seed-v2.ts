import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const instructors = await prisma.instructor.count();
  const learners = await prisma.learner.count();
  const sessions = await prisma.trainingSession.count();
  const bookings = await prisma.booking.count();

  console.log({ instructors, learners, sessions, bookings });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
