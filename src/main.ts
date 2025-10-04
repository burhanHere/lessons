import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // enable CORS
  app.enableCors();

  // setting global prefix for all routes
  app.setGlobalPrefix('lessons/api'); // http://localhost:3000/lessons/api

  // Swagger Config
  const config = new DocumentBuilder()
    .setTitle('lessons') // Title shown in Swagger UI
    .setDescription('API documentation for my lesson01 NestJS project')
    .setVersion('1.0')
    .addBearerAuth() // If you need JWT Auth
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('lessons/api-docs', app, document); // URL: http://localhost:3000/lessons/api-docs

  await app.listen(process.env.PORT ?? 3000);
}

void bootstrap();
