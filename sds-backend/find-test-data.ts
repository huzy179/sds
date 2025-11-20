import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Find a valid learner
  const learner = await prisma.learner.findFirst();
  
  // Find an available session or instructor
  const session = await prisma.trainingSession.findFirst({
    where: { status: 'Available' },
    include: { instructor: true }
  });

  console.log('Test Data:');
  console.log('Learner ID:', learner?.id);
  if (session) {
    console.log('Available Session:', session.startTime, 'Instructor:', session.instructor.name);
  } else {
    console.log('No available session found. You can create a new one by picking a future date.');
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
