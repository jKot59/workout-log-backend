import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { ProgramExercises } from './program-exercises.entity';
import { ExerciseSets } from './program-sets.entity';

@Entity()
export class ExerciseRecords {
  @PrimaryGeneratedColumn({ type: 'integer' })
  id: number;

  @ManyToOne(() => ProgramExercises, (exercise) => exercise.id, {
    nullable: false,
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'programExerciseId' })
  programExerciseId: ProgramExercises;

  @Column()
  date: Date;

  @OneToMany(() => ExerciseSets, (exerciseSet) => exerciseSet.exerciseRecord)
  exerciseSets: ExerciseSets[];
}
