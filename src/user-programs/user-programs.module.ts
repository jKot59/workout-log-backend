import { Module } from '@nestjs/common';
import { UserProgramsController } from './user-programs.controller';
import { UserProgramsService } from './user-programs.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserPrograms } from './user-programs.entity';
import { ProgramExercises } from './program-exercises.entity';
import { ProgramSets } from './program-sets.entity';
import { Exercise } from '../exercises/exercise.entity';
import { User } from '../auth/user.entity';
import { AuthModule } from '../auth/auth.module';

@Module({
  imports: [
    AuthModule,
    TypeOrmModule.forFeature([
      UserPrograms,
      ProgramExercises,
      ProgramSets,
      Exercise,
      User,
    ]),
  ],
  controllers: [UserProgramsController],
  providers: [UserProgramsService],
})
export class UserProgramsModule {}
