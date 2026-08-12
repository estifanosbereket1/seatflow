import { NestFactory } from '@nestjs/core';
import { EventServiceModule } from './event-service.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(EventServiceModule);
  app.useGlobalPipes(
    new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }),
  );
  await app.listen(process.env.port ?? 3000);
}
bootstrap();
