import { Module } from '@nestjs/common';
import { Equipment } from './equipment/equipment.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EquipmentModule } from './equipment/equipment.module';
import { AuthModule } from './auth/auth.module';
import { User } from './auth/user.entity';
import { ExercisesModule } from './exercises/exercises.module';
import { UserProgramsModule } from './user-programs/user-programs.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'postgres',
      port: Number(process.env.DB_PORT),
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_DATABASE,
      autoLoadEntities: true,
      synchronize: false,
    }),
    EquipmentModule,
    AuthModule,
    ExercisesModule,
    UserProgramsModule,
  ],
})
export class AppModule {}
