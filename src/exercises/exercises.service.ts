import { Injectable } from '@nestjs/common';
import { IsNull, Repository } from 'typeorm';
import { Exercise } from './exercise.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { exerciseDto } from './dto/exerciseDto';
import { User } from 'src/auth/user.entity';

@Injectable()
export class ExercisesService {
  constructor(
    @InjectRepository(Exercise)
    private readonly exerciseRepository: Repository<Exercise>,
  ) {}

  getAll(user: User) {
    return this.exerciseRepository.find({
      order: { name: 'ASC' },
      where: [{ userId: user.id }, { userId: IsNull() }],
    });
  }

  addUserExercise(dto: exerciseDto, user: User) {
    return this.exerciseRepository.manager.transaction(async (manager) => {
      manager.save(
        manager.create(Exercise, {
          name: dto.name,
          image: dto.image, //TODO save to S3 and keep only link
          muscleGroup: dto.muscleGroup,
          userId: user.id,
        }),
      );
    });
  }
}
