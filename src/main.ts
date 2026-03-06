import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors();
  
  const port = parseInt(process.env.PORT || process.env.BACKEND_PORT || '3000', 10);
  
  await app.listen(port);
  console.log(`🚀 Proxy API is running on: http://localhost:${port}`);
}
bootstrap();