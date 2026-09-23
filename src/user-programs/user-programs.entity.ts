import { User } from '../auth/user.entity';
import { Equipment } from '../equipment/equipment.entity';
import {
  Column,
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

  // @Column({ type: 'jsonb', nullable: true })
  // @Column()
  // exercises: {
  //   name: string;
  //   set: {
  //     date: string;
  //     reps: (string | undefined)[];
  //     equipmentList: Equipment[];
  //   }[];
  // }[];
  @ManyToOne(() => User, (user) => user.id, { nullable: false })
  @JoinColumn({ name: 'userId' })
  user: User;

  @OneToMany(
    () => ProgramExercises,
    (programExercise) => programExercise.programId,
  )
  programExercises: ProgramExercises[];

  @Column({ type: 'timestamp' })
  createdAt: Date;
}
//TODO better idea to store exercises
