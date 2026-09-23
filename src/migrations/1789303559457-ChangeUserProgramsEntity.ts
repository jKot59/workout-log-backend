import { MigrationInterface, QueryRunner } from "typeorm";

export class ChangeUserProgramsEntity1789303559457 implements MigrationInterface {
    name = 'ChangeUserProgramsEntity1789303559457'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "user_programs" DROP COLUMN "timestamp"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "user_programs" ADD "timestamp" character varying NOT NULL`);
    }

}
