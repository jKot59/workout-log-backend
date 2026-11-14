import { MigrationInterface, QueryRunner } from "typeorm";

export class AddedExerciseRecordTable1793182517859 implements MigrationInterface {
    name = 'AddedExerciseRecordTable1793182517859'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "exercise_sets" DROP CONSTRAINT "FK_db057411477a4a26c857176bcc4"`);
        await queryRunner.query(`ALTER TABLE "exercise_sets" ALTER COLUMN "exerciseRecordId" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "exercise_sets" ADD CONSTRAINT "FK_db057411477a4a26c857176bcc4" FOREIGN KEY ("exerciseRecordId") REFERENCES "exercise_records"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "exercise_sets" DROP CONSTRAINT "FK_db057411477a4a26c857176bcc4"`);
        await queryRunner.query(`ALTER TABLE "exercise_sets" ALTER COLUMN "exerciseRecordId" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "exercise_sets" ADD CONSTRAINT "FK_db057411477a4a26c857176bcc4" FOREIGN KEY ("exerciseRecordId") REFERENCES "exercise_records"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

}
