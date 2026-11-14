import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { ExerciseRecords } from './exercise-records.entity';

@Entity()
export class ExerciseSets {
  @PrimaryGeneratedColumn({ type: 'integer' })
  id: number;

  @Column({ type: 'integer' })
  setNumber: number;

  @Column()
  reps: string;

  @ManyToOne(() => ExerciseRecords, (exerciseRecord) => exerciseRecord.exerciseSets, {
    nullable: false,
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'exerciseRecordId' })
  exerciseRecord: ExerciseRecords;
}
