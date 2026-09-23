import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { ProgramExercises } from './program-exercises.entity';

@Entity()
export class ProgramSets {
  @PrimaryGeneratedColumn({ type: 'integer' })
  id: number;

  @Column({ type: 'integer' })
  setNumber: number;

  @Column()
  reps: string;

  @ManyToOne(() => ProgramExercises, (program) => program.programSets, {
    nullable: false,
  })
  @JoinColumn({ name: 'programExerciseId' })
  programExercises: ProgramExercises;
}
