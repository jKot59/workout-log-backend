import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { Exercise } from './exercise.entity';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class ExercisesService {
  constructor(
    @InjectRepository(Exercise)
    private readonly exerciseRepository: Repository<Exercise>,
  ) {}

  getAll() {
    return this.exerciseRepository.find({
      order: { name: 'ASC' },
    });
  }
}
