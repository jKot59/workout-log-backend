import { NestFactory } from '@nestjs/core';
import { EquipmentModule } from './equipment/equipment.module';

async function bootstrap() {
  const app = await NestFactory.create(EquipmentModule);

  app.enableCors({
    origin: 'http://localhost:3001',
  });

  app.setGlobalPrefix('api');

  await app.listen(process.env.PORT ?? 3000);
}

bootstrap();
