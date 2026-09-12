import 'dotenv/config';
import { DataSource } from 'typeorm';
import { Equipment } from './equipment/equipment.entity';
import { User } from './auth/user.entity';
import { Exercise } from './exercises/exercise.entity';

export default new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,

  entities: [Equipment, User, Exercise],
  migrations:
    process.env.NODE_ENV === 'production'
      ? ['dist/migrations/*.js']
      : ['src/migrations/*.ts'],

  synchronize: false, // false if project uses migrations
});
