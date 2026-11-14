import { MigrationInterface, QueryRunner } from "typeorm";

export class ChangeSetSchema21791017958466 implements MigrationInterface {
    name = 'ChangeSetSchema21791017958466'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "program_exercises" DROP COLUMN "date"`);
        await queryRunner.query(`ALTER TABLE "program_sets" ADD "date" TIMESTAMP NOT NULL DEFAULT now()`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "program_sets" DROP COLUMN "date"`);
        await queryRunner.query(`ALTER TABLE "program_exercises" ADD "date" TIMESTAMP NOT NULL`);
    }

}
