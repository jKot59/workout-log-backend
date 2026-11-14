import { MigrationInterface, QueryRunner } from "typeorm";

export class ChangeScheme1790517251287 implements MigrationInterface {
    name = 'ChangeScheme1790517251287'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "program_sets" ADD "programExerciseId" integer NOT NULL`);
        await queryRunner.query(`ALTER TABLE "program_sets" ADD CONSTRAINT "FK_5f93509a1ecb4e8f69ad1e8a3dd" FOREIGN KEY ("programExerciseId") REFERENCES "program_exercises"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "program_sets" DROP CONSTRAINT "FK_5f93509a1ecb4e8f69ad1e8a3dd"`);
        await queryRunner.query(`ALTER TABLE "program_sets" DROP COLUMN "programExerciseId"`);
    }

}
