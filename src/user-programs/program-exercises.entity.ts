import {
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  RelationId,
} from 'typeorm';
import { UserPrograms } from './user-programs.entity';
import { Exercise } from '../exercises/exercise.entity';
import { ExerciseRecords } from './exercise-records.entity';

@Entity()
export class ProgramExercises {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => UserPrograms, (program) => program.programExercises, {
    nullable: false,
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'programId' })
  programId: UserPrograms;

  @ManyToOne(() => Exercise, (exercise) => exercise.id, { nullable: true })
  @JoinColumn({ name: 'exercise' })
  exercise: Exercise;

  // Exposes the related exercise ID for reads; set the exercise relation to change it.
  @RelationId((programExercise: ProgramExercises) => programExercise.exercise)
  catalogExerciseId: number;

  @OneToMany(
    () => ExerciseRecords,
    (exerciseRecord) => exerciseRecord.programExerciseId,
  )
  exerciseRecords: ExerciseRecords[];

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;
}
