import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { UserPrograms } from './user-programs.entity';
import { ProgramSets } from './program-sets.entity';
import { Exercise } from '../exercises/exercise.entity';

@Entity()
export class ProgramExercises {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => UserPrograms, (program) => program.programExercises, {
    nullable: false,
  })
  @JoinColumn({ name: 'programId' })
  programId: UserPrograms;

  @ManyToOne(() => Exercise, (exercise) => exercise.id, { nullable: true })
  @JoinColumn({ name: 'exerciseId' })
  exerciseId: Exercise;

  @OneToMany(() => ProgramSets, (programSet) => programSet.programExercises)
  programSets: ProgramSets[];
}
