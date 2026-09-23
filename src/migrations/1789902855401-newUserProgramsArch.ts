import { MigrationInterface, QueryRunner } from 'typeorm';

export class NewUserProgramsArch1789902855401 implements MigrationInterface {
  name = 'NewUserProgramsArch1789902855401';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "program_exercises" ("id" SERIAL NOT NULL, "programId" integer NOT NULL, "exerciseId" integer NOT NULL, CONSTRAINT "PK_fcade61a45548d5cf1d0ff08140" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "program_sets" ("id" SERIAL NOT NULL, "programExerciseId" integer NOT NULL, CONSTRAINT "PK_01370646163af1b6fca639c6ce1" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_programs" DROP COLUMN "exercises"`,
    );
    await queryRunner.query(`ALTER TABLE "users" ADD "id" SERIAL NOT NULL`);
    await queryRunner.query(
      `ALTER TABLE "users" DROP CONSTRAINT "PK_fe0bb3f6520ee0469504521e710"`,
    );
    await queryRunner.query(
      `ALTER TABLE "users" ADD CONSTRAINT "PK_16f6cb1674a934b41b915a46ae0" PRIMARY KEY ("username", "id")`,
    );
    await queryRunner.query(
      `ALTER TABLE "users" ADD "createdAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP`,
    );
    await queryRunner.query(
      `ALTER TABLE "users" ALTER COLUMN "createdAt" DROP DEFAULT`,
    );
    await queryRunner.query(`ALTER TABLE "exercise" ADD "id" SERIAL NOT NULL`);
    await queryRunner.query(
      `ALTER TABLE "exercise" DROP CONSTRAINT "PK_4420597915e901ab5d6f2bcaee4"`,
    );
    await queryRunner.query(
      `ALTER TABLE "exercise" ADD CONSTRAINT "PK_5e72773138eb4afbb2f89811c98" PRIMARY KEY ("name", "id")`,
    );
    await queryRunner.query(
      `ALTER TABLE "exercise" ADD "createdAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP`,
    );
    await queryRunner.query(
      `ALTER TABLE "exercise" ALTER COLUMN "createdAt" DROP DEFAULT`,
    );
    await queryRunner.query(`ALTER TABLE "exercise" ADD "userId" integer`);
    await queryRunner.query(
      `ALTER TABLE "user_programs" ADD "id" SERIAL NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_programs" DROP CONSTRAINT "PK_3e1a4090490ca65a39ce2489393"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_programs" ADD CONSTRAINT "PK_ce6147d0c4c6f77860b200c4b32" PRIMARY KEY ("name", "id")`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_programs" ADD "createdAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_programs" ALTER COLUMN "createdAt" DROP DEFAULT`,
    );
    await queryRunner.query(`ALTER TABLE "user_programs" ADD "userId" integer`);
    await queryRunner.query(
      `UPDATE "user_programs" SET "userId" = (SELECT "id" FROM "users" ORDER BY "id" LIMIT 1) WHERE "userId" IS NULL`,
    );
    await queryRunner.query(
      `DO $$ BEGIN IF EXISTS (SELECT 1 FROM "user_programs" WHERE "userId" IS NULL) THEN RAISE EXCEPTION 'Cannot assign legacy programs because no users exist'; END IF; END $$`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_programs" ALTER COLUMN "userId" SET NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "users" DROP CONSTRAINT "PK_16f6cb1674a934b41b915a46ae0"`,
    );
    await queryRunner.query(
      `ALTER TABLE "users" ADD CONSTRAINT "PK_a3ffb1c0c8416b9fc6f907b7433" PRIMARY KEY ("id")`,
    );
    await queryRunner.query(
      `ALTER TABLE "exercise" DROP CONSTRAINT "PK_5e72773138eb4afbb2f89811c98"`,
    );
    await queryRunner.query(
      `ALTER TABLE "exercise" ADD CONSTRAINT "PK_a0f107e3a2ef2742c1e91d97c14" PRIMARY KEY ("id")`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_programs" DROP CONSTRAINT "PK_ce6147d0c4c6f77860b200c4b32"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_programs" ADD CONSTRAINT "PK_2070cfe0923f3302e9d2ff3a588" PRIMARY KEY ("id")`,
    );
    await queryRunner.query(
      `ALTER TABLE "exercise" ADD CONSTRAINT "FK_0600c3e625643c18323ede9ae02" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_programs" ADD CONSTRAINT "FK_7d62dda22e194c52ee87b7f07e4" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "program_exercises" ADD CONSTRAINT "FK_71fdecb1143cdcf1d507265b5e5" FOREIGN KEY ("programId") REFERENCES "user_programs"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "program_exercises" ADD CONSTRAINT "FK_f6be1e0f155a528dd8f922d558d" FOREIGN KEY ("exerciseId") REFERENCES "exercise"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "program_sets" ADD CONSTRAINT "FK_5f93509a1ecb4e8f69ad1e8a3dd" FOREIGN KEY ("programExerciseId") REFERENCES "program_exercises"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "program_sets" DROP CONSTRAINT "FK_5f93509a1ecb4e8f69ad1e8a3dd"`,
    );
    await queryRunner.query(
      `ALTER TABLE "program_exercises" DROP CONSTRAINT "FK_f6be1e0f155a528dd8f922d558d"`,
    );
    await queryRunner.query(
      `ALTER TABLE "program_exercises" DROP CONSTRAINT "FK_71fdecb1143cdcf1d507265b5e5"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_programs" DROP CONSTRAINT "FK_7d62dda22e194c52ee87b7f07e4"`,
    );
    await queryRunner.query(
      `ALTER TABLE "exercise" DROP CONSTRAINT "FK_0600c3e625643c18323ede9ae02"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_programs" DROP CONSTRAINT "PK_2070cfe0923f3302e9d2ff3a588"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_programs" ADD CONSTRAINT "PK_ce6147d0c4c6f77860b200c4b32" PRIMARY KEY ("name", "id")`,
    );
    await queryRunner.query(
      `ALTER TABLE "exercise" DROP CONSTRAINT "PK_a0f107e3a2ef2742c1e91d97c14"`,
    );
    await queryRunner.query(
      `ALTER TABLE "exercise" ADD CONSTRAINT "PK_5e72773138eb4afbb2f89811c98" PRIMARY KEY ("name", "id")`,
    );
    await queryRunner.query(
      `ALTER TABLE "users" DROP CONSTRAINT "PK_a3ffb1c0c8416b9fc6f907b7433"`,
    );
    await queryRunner.query(
      `ALTER TABLE "users" ADD CONSTRAINT "PK_16f6cb1674a934b41b915a46ae0" PRIMARY KEY ("username", "id")`,
    );
    await queryRunner.query(`ALTER TABLE "user_programs" DROP COLUMN "userId"`);
    await queryRunner.query(
      `ALTER TABLE "user_programs" DROP COLUMN "createdAt"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_programs" DROP CONSTRAINT "PK_ce6147d0c4c6f77860b200c4b32"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_programs" ADD CONSTRAINT "PK_3e1a4090490ca65a39ce2489393" PRIMARY KEY ("name")`,
    );
    await queryRunner.query(`ALTER TABLE "user_programs" DROP COLUMN "id"`);
    await queryRunner.query(`ALTER TABLE "exercise" DROP COLUMN "userId"`);
    await queryRunner.query(`ALTER TABLE "exercise" DROP COLUMN "createdAt"`);
    await queryRunner.query(
      `ALTER TABLE "exercise" DROP CONSTRAINT "PK_5e72773138eb4afbb2f89811c98"`,
    );
    await queryRunner.query(
      `ALTER TABLE "exercise" ADD CONSTRAINT "PK_4420597915e901ab5d6f2bcaee4" PRIMARY KEY ("name")`,
    );
    await queryRunner.query(`ALTER TABLE "exercise" DROP COLUMN "id"`);
    await queryRunner.query(`ALTER TABLE "users" DROP COLUMN "createdAt"`);
    await queryRunner.query(
      `ALTER TABLE "users" DROP CONSTRAINT "PK_16f6cb1674a934b41b915a46ae0"`,
    );
    await queryRunner.query(
      `ALTER TABLE "users" ADD CONSTRAINT "PK_fe0bb3f6520ee0469504521e710" PRIMARY KEY ("username")`,
    );
    await queryRunner.query(`ALTER TABLE "users" DROP COLUMN "id"`);
    await queryRunner.query(
      `ALTER TABLE "user_programs" ADD "exercises" jsonb`,
    );
    await queryRunner.query(`DROP TABLE "program_sets"`);
    await queryRunner.query(`DROP TABLE "program_exercises"`);
  }
}
