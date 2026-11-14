import { MigrationInterface, QueryRunner } from "typeorm";

export class ChangeCheme1790515956281 implements MigrationInterface {
    name = 'ChangeCheme1790515956281'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "program_sets" DROP CONSTRAINT "FK_5f93509a1ecb4e8f69ad1e8a3dd"`);
        await queryRunner.query(`ALTER TABLE "program_sets" DROP COLUMN "programExerciseId"`);
        await queryRunner.query(`ALTER TABLE "program_exercises" ADD "date" TIMESTAMP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "program_exercises" DROP CONSTRAINT "FK_f6be1e0f155a528dd8f922d558d"`);
        await queryRunner.query(`ALTER TABLE "program_exercises" ALTER COLUMN "exerciseId" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "program_exercises" ADD CONSTRAINT "FK_f6be1e0f155a528dd8f922d558d" FOREIGN KEY ("exerciseId") REFERENCES "exercise"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "program_exercises" DROP CONSTRAINT "FK_f6be1e0f155a528dd8f922d558d"`);
        await queryRunner.query(`ALTER TABLE "program_exercises" ALTER COLUMN "exerciseId" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "program_exercises" ADD CONSTRAINT "FK_f6be1e0f155a528dd8f922d558d" FOREIGN KEY ("exerciseId") REFERENCES "exercise"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "program_exercises" DROP COLUMN "date"`);
        await queryRunner.query(`ALTER TABLE "program_sets" ADD "programExerciseId" integer NOT NULL`);
        await queryRunner.query(`ALTER TABLE "program_sets" ADD CONSTRAINT "FK_5f93509a1ecb4e8f69ad1e8a3dd" FOREIGN KEY ("programExerciseId") REFERENCES "program_exercises"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

}
