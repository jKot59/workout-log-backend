import { Column, Entity, PrimaryColumn } from 'typeorm';

@Entity()
export class Equipment {
  @PrimaryColumn({ unique: true })
  id: string;

  @Column()
  name: string;
}
