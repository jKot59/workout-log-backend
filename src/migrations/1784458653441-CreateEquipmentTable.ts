import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateEquipmentTable1784458653441 implements MigrationInterface {
    name = 'CreateEquipmentTable1784458653441'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "equipment" ("id" SERIAL NOT NULL, "name" character varying NOT NULL, CONSTRAINT "UQ_b44a87bec78c8cf13f5bb838577" UNIQUE ("name"), CONSTRAINT "PK_0722e1b9d6eb19f5874c1678740" PRIMARY KEY ("id"))`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "equipment"`);
    }

}
