import { Column, Entity, PrimaryColumn } from 'typeorm';

@Entity()
export class Exercise {
  @PrimaryColumn()
  name: string;

  @Column({ nullable: true })
  image: string;

  @Column()
  muscleGroup: string;
}
