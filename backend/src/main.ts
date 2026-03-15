import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { CustomLogger } from './common/logger/custom-logger.service';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const customLogger = app.get(CustomLogger);
  app.useLogger(customLogger);
  app.enableCors();
  await app.listen(process.env.PORT ?? 8080);
}
bootstrap();
