import { PrismaClient } from '@/generated/prisma';
import { connectDatabase, disconnectDatabase } from '@/config/database';

export interface Dependencies {
  prisma: PrismaClient;
}

export class DependencyFactory {
  private dependencies: Dependencies | null = null;

  async create(): Promise<Dependencies> {
    if (this.dependencies) {
      return this.dependencies;
    }

    try {
      const prisma = new PrismaClient();
      await connectDatabase(prisma);

      this.dependencies = {
        prisma,
      };

      return this.dependencies;
    } catch (error) {
      console.error('❌ Failed to create dependencies:', error);
      throw error;
    }
  }

  async cleanup(): Promise<void> {
    if (this.dependencies?.prisma) {
      await disconnectDatabase(this.dependencies.prisma);
      this.dependencies = null;
    }
  }
}

export const dependencyFactory = new DependencyFactory();
