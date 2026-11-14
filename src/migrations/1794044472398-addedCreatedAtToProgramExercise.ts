import { MigrationInterface, QueryRunner } from "typeorm";

export class AddedCreatedAtToProgramExercise1794044472398 implements MigrationInterface {
    name = 'AddedCreatedAtToProgramExercise1794044472398'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "program_exercises" ADD "createdAt" TIMESTAMP NOT NULL DEFAULT now()`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "program_exercises" DROP COLUMN "createdAt"`);
    }

}
