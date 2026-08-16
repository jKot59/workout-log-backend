import { Column, Entity, PrimaryColumn } from 'typeorm';

@Entity('users')
export class User {
  @PrimaryColumn()
  username: string;

  @Column()
  password: string;

  @Column()
  refreshTokenHash?: string;

  @Column({ type: 'timestamptz', nullable: true })
  refreshTokenExpiresAt?: Date;
}
