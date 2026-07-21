import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  await prisma.quiz.create({
    data: {
      title: 'General Knowledge',
      questions: {
        create: [
          {
            text: 'The Earth is flat.',
            type: 'BOOLEAN',
            correctAnswer: false,
            order: 0,
          },
          {
            text: 'What is the capital of France?',
            type: 'INPUT',
            correctAnswer: 'Paris',
            order: 1,
          },
          {
            text: 'Which of the following are primary colors?',
            type: 'CHECKBOX',
            options: ['Red', 'Green', 'Blue', 'Yellow'],
            correctAnswer: ['Red', 'Blue', 'Yellow'],
            order: 2,
          },
        ],
      },
    },
  });
}

main()
  .then(async () => {
    console.log('Seed data created.');
    await prisma.$disconnect();
  })
  .catch(async (err) => {
    console.error(err);
    await prisma.$disconnect();
    process.exit(1);
  });
