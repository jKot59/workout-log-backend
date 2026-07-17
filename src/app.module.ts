import { Module } from '@nestjs/common';
import { Equipment } from './equipment/equipment.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EquipmentModule } from './equipment/equipment.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'host.docker.internal',
      // host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'postgres',
      database: 'workout-log',
      autoLoadEntities: true,
      synchronize: false,
      entities: [Equipment],
    }),
    EquipmentModule,
  ],
})
export class AppModule {}
