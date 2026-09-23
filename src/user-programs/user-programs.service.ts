import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { UserPrograms } from './user-programs.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { userProgramDto } from './dto/userProgramDto';
import { ProgramExercises } from './program-exercises.entity';
import { ProgramSets } from './program-sets.entity';
import { Exercise } from '../exercises/exercise.entity';
import { User } from '../auth/user.entity';

@Injectable()
export class UserProgramsService {
  constructor(
    @InjectRepository(UserPrograms)
    private readonly userProgramsRepository: Repository<UserPrograms>,
  ) {}

  getAll(user: User) {
    return this.userProgramsRepository.find({
      where: { user: { id: user.id } },
      relations: {
        programExercises: {
          programSets: true,
        },
      },
    });
  }

  async createUserProgram(dto: userProgramDto, user: User) {
    return this.userProgramsRepository.manager.transaction(async (manager) => {
      const program = await manager.save(
        manager.create(UserPrograms, {
          name: dto.programName,
          user,
          createdAt: new Date(),
        }),
      );

      for (const exerciseDto of dto.exercises ?? []) {
        const exercise = await manager.findOneByOrFail(Exercise, {
          id: exerciseDto.exerciseId,
        });
        const programExercise = await manager.save(
          manager.create(ProgramExercises, {
            programId: program,
            exerciseId: exercise,
          }),
        );

        await manager.save(
          (exerciseDto.sets ?? []).map((setDto) =>
            manager.create(ProgramSets, {
              programExercises: programExercise,
              setNumber: setDto.setNumber,
              reps: setDto.reps,
            }),
          ),
        );
      }

      return manager.findOneOrFail(UserPrograms, {
        where: { id: program.id },
        relations: { programExercises: { programSets: true } },
      });
    });
  }

  deleteUserProgram() {}

  changeUserProgram() {}
}
