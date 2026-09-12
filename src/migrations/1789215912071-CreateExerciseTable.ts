import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateExerciseTable1789215912071 implements MigrationInterface {
  name = 'CreateExerciseTable1789215912071';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "exercise" ("name" character varying NOT NULL, "image" character varying, "muscleGroup" character varying NOT NULL, CONSTRAINT "PK_4420597915e901ab5d6f2bcaee4" PRIMARY KEY ("name"))`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "exercise"`);
  }
}
