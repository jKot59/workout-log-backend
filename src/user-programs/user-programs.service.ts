import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { DeepPartial, Repository } from 'typeorm';
import { UserPrograms } from './user-programs.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { userProgramDto } from './dto/userProgramDto';
import { ProgramExercises } from './program-exercises.entity';
import { ExerciseSets } from './program-sets.entity';
import { ExerciseRecords } from './exercise-records.entity';
import { Exercise } from '../exercises/exercise.entity';
import { User } from '../auth/user.entity';

@Injectable()
export class UserProgramsService {
  constructor(
    @InjectRepository(UserPrograms)
    private readonly userProgramsRepository: Repository<UserPrograms>,
  ) {}

  getAllPrograms(user: User) {
    return this.userProgramsRepository.find({
      where: { user: { id: user.id } },
    });
  }

  async createUserProgram(dto: userProgramDto, user: User) {
    return this.userProgramsRepository.manager.transaction(async (manager) => {
      const program = await manager.save(
        manager.create(UserPrograms, {
          name: dto.programName,
          user,
        }),
      );

      return manager.findOneOrFail(UserPrograms, {
        where: { id: program.id },
        // relations: { programExercises: { programSets: true } },
      });
    });
  }

  async addProgramExercise(
    dto: { programId: number; exerciseId: number },
    user: User,
  ) {
    return this.userProgramsRepository.manager.transaction(async (manager) => {
      const exercise = await manager.save(
        manager.create(ProgramExercises, {
          programId: { id: dto.programId },
          exercise: { id: dto.exerciseId },
        }),
      );

      return manager.findOneOrFail(ProgramExercises, {
        where: { id: exercise.id },
        // relations: { programSets: true },
      });
    });
  }

  async addExerciseRecord(dto: { programExerciseId: number }, user: User) {
    //TODO check if user is authorized to change this data
    return this.userProgramsRepository.manager.transaction(async (manager) => {
      const exerciseRecord = await manager.save(
        manager.create(ExerciseRecords, {
          programExerciseId: { id: dto.programExerciseId },
          date: new Date(),
        }),
      );

      const sets: DeepPartial<ExerciseSets>[] = [
        {
          exerciseRecord,
          setNumber: 1,
          reps: '0',
        },
        {
          exerciseRecord,
          setNumber: 2,
          reps: '0',
        },
        {
          exerciseRecord,
          setNumber: 3,
          reps: '0',
        },
      ];

      await manager.save(manager.create(ExerciseSets, sets));
    });
  }

  async changeProgramExercise(
    dto: { exerciseSetId: number; reps: string },
    user: User,
  ) {
    return this.userProgramsRepository.manager.transaction(async (manager) => {
      const exerciseSet = await manager
        .createQueryBuilder(ExerciseSets, 'exerciseSet')
        .innerJoin('exerciseSet.exerciseRecord', 'exerciseRecord')
        .innerJoin('exerciseRecord.programExerciseId', 'programExercise')
        .innerJoin('programExercise.programId', 'program')
        .innerJoin('program.user', 'owner')
        .where('exerciseSet.id = :exerciseSetId', {
          exerciseSetId: Number(dto.exerciseSetId),
        })
        .andWhere('owner.id = :userId', { userId: user.id })
        .getOne();

      if (!exerciseSet) {
        throw new NotFoundException('Program set not found');
      }

      exerciseSet.reps = dto.reps;
      return manager.save(exerciseSet);
    });
  }

  async addNewSet(dto: { recordId: number }, user: User) {
    return this.userProgramsRepository.manager.transaction(async (manager) => {
      const record = await manager.getRepository(ExerciseRecords).findOne({
        where: { id: dto.recordId },
        relations: {
          programExerciseId: {
            programId: {
              user: true,
            },
          },
        },
      });

      if (!record || record.programExerciseId.programId.user.id !== user.id) {
        throw new NotFoundException();
      }

      const lastSet = await manager.getRepository(ExerciseSets).findOne({
        where: { exerciseRecord: { id: record.id } },
        order: { setNumber: 'DESC' },
      });

      return manager.save(
        ExerciseSets,
        manager.create(ExerciseSets, {
          exerciseRecord: record,
          setNumber: (lastSet?.setNumber ?? 0) + 1,
          reps: '0',
        }),
      );
    });
  }

  getAllExercises(user: User) {
    return this.userProgramsRepository.manager.find(UserPrograms, {
      where: { user: { id: user.id } },
      relations: {
        programExercises: { exerciseRecords: { exerciseSets: true } },
      },
      loadRelationIds: {
        relations: ['programExercises.exerciseId'],
      },
      order: {
        programExercises: {
          createdAt: 'ASC',
          exerciseRecords: {
            date: 'DESC',
            exerciseSets: { setNumber: 'ASC' },
          },
        },
      },
    });
  }

  deleteUserProgram(dto: { programId: number }, user: User) {
    return this.userProgramsRepository.manager.transaction(async (manager) => {
      const program = await manager
        .createQueryBuilder(UserPrograms, 'program')
        .innerJoin('program.user', 'owner')
        .where('program.id = :programId', { programId: dto.programId })
        .andWhere('owner.id = :userId', { userId: user.id })
        .getOne();

      if (!program) throw new NotFoundException("User's program not found");

      return manager.delete(UserPrograms, { id: program.id });
    });
  }

  //TODO move dto to a file
  deleteProgramExercise(dto: { programExerciseId: number }, user: User) {
    return this.userProgramsRepository.manager.transaction(async (manager) => {
      const programExercise = await manager
        .createQueryBuilder(ProgramExercises, 'exercise')
        .innerJoin('exercise.programId', 'program')
        .innerJoin('program.user', 'owner')
        .where('exercise.id = :programExerciseId', {
          programExerciseId: dto.programExerciseId,
        })
        .andWhere('owner.id = :userId', { userId: user.id })
        .getOne();

      if (!programExercise)
        throw new NotFoundException('Program exercise not found');

      return manager.delete(ProgramExercises, { id: programExercise.id });
    });
  }

  deleteExerciseRecord(dto: { recordId: number }, user: User) {
    return this.userProgramsRepository.manager.transaction(async (manager) => {
      const repository = await manager.getRepository(ExerciseRecords);

      const record = await repository.findOne({
        where: { id: dto.recordId },
        relations: {
          programExerciseId: {
            programId: {
              user: true,
            },
          },
        },
      });

      if (!record || record.programExerciseId.programId.user.id !== user.id) {
        throw new NotFoundException();
      }

      await repository.remove(record);

      return {
        success: true,
        message: 'Exercise record deleted',
      };
    });
  }
}
