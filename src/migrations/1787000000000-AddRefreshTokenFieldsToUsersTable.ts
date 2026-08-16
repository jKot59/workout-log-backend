import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddRefreshTokenFieldsToUsersTable1787000000000 implements MigrationInterface {
  name = 'AddRefreshTokenFieldsToUsersTable1787000000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "users"
      ADD "refreshTokenHash" character varying,
      ADD "refreshTokenExpiresAt" TIMESTAMP WITH TIME ZONE
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "users"
      DROP COLUMN "refreshTokenExpiresAt",
      DROP COLUMN "refreshTokenHash"
    `);
  }
}
