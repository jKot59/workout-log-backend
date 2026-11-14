import { MigrationInterface, QueryRunner } from "typeorm";

export class ChangedeletionCascadeForPrograms1792315889012 implements MigrationInterface {
    name = 'ChangedeletionCascadeForPrograms1792315889012'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "program_exercises" DROP CONSTRAINT "FK_71fdecb1143cdcf1d507265b5e5"`);
        await queryRunner.query(`ALTER TABLE "program_exercises" ADD CONSTRAINT "FK_71fdecb1143cdcf1d507265b5e5" FOREIGN KEY ("programId") REFERENCES "user_programs"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "program_exercises" DROP CONSTRAINT "FK_71fdecb1143cdcf1d507265b5e5"`);
        await queryRunner.query(`ALTER TABLE "program_exercises" ADD CONSTRAINT "FK_71fdecb1143cdcf1d507265b5e5" FOREIGN KEY ("programId") REFERENCES "user_programs"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

}
