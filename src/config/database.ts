import { PrismaClient } from '@/generated/prisma';

export const connectDatabase = async (prisma: PrismaClient): Promise<void> => {
  try {
    await prisma.$connect();
    console.log('✅ Database connected successfully');
  } catch (error) {
    console.error('❌ Database connection failed:', error);
    process.exit(1);
  }
};

export const disconnectDatabase = async (
  prisma: PrismaClient
): Promise<void> => {
  await prisma.$disconnect();
  console.log('📦 Database disconnected');
};
