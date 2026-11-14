import { User } from '../auth/user.entity';
import { Equipment } from '../equipment/equipment.entity';
import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryColumn,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { ProgramExercises } from './program-exercises.entity';

@Entity()
export class UserPrograms {
  @PrimaryGeneratedColumn({ type: 'integer' })
  id: number;

  @Column()
  name: string;

  @ManyToOne(() => User, (user) => user.id, { nullable: false })
  @JoinColumn({ name: 'userId' })
  user: User;

  @OneToMany(
    () => ProgramExercises,
    (programExercise) => programExercise.programId,
  )
  programExercises: ProgramExercises[];

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;
}
