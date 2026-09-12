import { MigrationInterface, QueryRunner } from "typeorm";

export class RenameExerciseMuscleGroup1789218805821 implements MigrationInterface {
    name = 'RenameExerciseMuscleGroup1789218805821'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "exercise" RENAME COLUMN "musculeGroup" TO "muscleGroup"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "exercise" RENAME COLUMN "muscleGroup" TO "musculeGroup"`);
    }

}
