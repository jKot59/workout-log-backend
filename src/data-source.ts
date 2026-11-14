import 'dotenv/config';
import { DataSource } from 'typeorm';
import { Equipment } from './equipment/equipment.entity';
import { Exercise } from './exercises/exercise.entity';
import { UserPrograms } from './user-programs/user-programs.entity';
import { ProgramExercises } from './user-programs/program-exercises.entity';
import { ExerciseSets } from './user-programs/program-sets.entity';
import { ExerciseRecords } from './user-programs/exercise-records.entity';
import { User } from './auth/user.entity';

export default new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,

  entities: [
    Equipment,
    User,
    Exercise,
    UserPrograms,
    ProgramExercises,
    ExerciseSets,
    ExerciseRecords,
  ],
  migrations:
    process.env.NODE_ENV === 'production'
      ? ['dist/migrations/*.js']
      : ['src/migrations/*.ts'],

  synchronize: false, // false if project uses migrations
});
