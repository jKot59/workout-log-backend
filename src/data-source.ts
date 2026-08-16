import 'dotenv/config';
import { DataSource } from 'typeorm';
import { Equipment } from './equipment/equipment.entity';
import { User } from './auth/user.entity';

export default new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,

  entities: [Equipment, User],
  migrations: process.env.NODE_ENV === 'production'
    ? ['dist/migrations/*.js']
    : ['src/migrations/*.ts'],

  synchronize: true,
});
