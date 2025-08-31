import express from 'express';
import cors from 'cors';
import env from '@/config/env';
import { dependencyFactory } from '@/lib/dependency-factory';
import { errorHandler } from '@/api/middlewares/error-handler';
import { notFoundHandler } from '@/api/middlewares/notFound';
import { createApiRoutes } from '@/api/routes';
import { ApiResponse } from '@/utils/api-response';

async function startServer(): Promise<void> {
  try {
    const app = express();

    // CORS setup
    app.use(cors());

    // JSON parsing
    app.use(express.json({ limit: '10mb' }));
    app.use(express.urlencoded({ extended: true, limit: '10mb' }));

    // health check endpoint
    app.get('/health', (req, res) => {
      ApiResponse.success(res, {
        message: 'Server is running',
        timestamp: new Date().toISOString(),
      });
    });

    console.log('✅ Express middleware configured');

    // Create all dependencies upfront
    const dependencies = await dependencyFactory.create();
    console.log('✅ Dependencies initialized');

    // Create routes with injected dependencies
    const apiRoutes = createApiRoutes(dependencies);
    app.use('/api', apiRoutes);
    console.log('✅ Routes configured');

    // 404 handler
    app.use(notFoundHandler);

    // Global error handler
    app.use(errorHandler);

    // Start server
    app.listen(env.PORT, () => {
      console.log(`🚀 Server is running on port ${env.PORT}`);
    });

    // Graceful shutdown
    process.on('SIGTERM', async () => {
      console.log('🔄 Shutting down gracefully...');
      await dependencyFactory.cleanup();
      process.exit(0);
    });

    process.on('SIGINT', async () => {
      console.log('🔄 Shutting down gracefully...');
      await dependencyFactory.cleanup();
      process.exit(0);
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
}

startServer();
