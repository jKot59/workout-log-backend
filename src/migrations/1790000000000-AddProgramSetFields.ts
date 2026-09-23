import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddProgramSetFields1790000000000 implements MigrationInterface {
  name = 'AddProgramSetFields1790000000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "program_sets" ADD "setNumber" integer NOT NULL DEFAULT 1`,
    );
    await queryRunner.query(
      `ALTER TABLE "program_sets" ADD "reps" character varying NOT NULL DEFAULT ''`,
    );
    await queryRunner.query(
      `ALTER TABLE "program_sets" ALTER COLUMN "setNumber" DROP DEFAULT`,
    );
    await queryRunner.query(
      `ALTER TABLE "program_sets" ALTER COLUMN "reps" DROP DEFAULT`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "program_sets" DROP COLUMN "reps"`);
    await queryRunner.query(
      `ALTER TABLE "program_sets" DROP COLUMN "setNumber"`,
    );
  }
}
