import { MigrationInterface, QueryRunner } from "typeorm";

export class AddUserProgramsRepo1789302727053 implements MigrationInterface {
    name = 'AddUserProgramsRepo1789302727053'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "user_programs" ("name" character varying NOT NULL, "exercises" jsonb, "timestamp" character varying NOT NULL, CONSTRAINT "PK_3e1a4090490ca65a39ce2489393" PRIMARY KEY ("name"))`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "user_programs"`);
    }

}
