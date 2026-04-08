import { MigrationInterface, QueryRunner } from "typeorm";

export class InitialSchema1775636756267 implements MigrationInterface {
    name = 'InitialSchema1775636756267'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "activations" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "email" character varying(255) NOT NULL, "promo_code_id" uuid NOT NULL, "activated_at" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_db9ffdd659f4ac699248030b596" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE INDEX "IDX_61e0a83d956626d17b494288ac" ON "activations" ("email") `);
        await queryRunner.query(`CREATE UNIQUE INDEX "IDX_40031be44895b44d7aeae7b293" ON "activations" ("email", "promo_code_id") `);
        await queryRunner.query(`CREATE TABLE "promo_codes" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "code" character varying(50) NOT NULL, "discount" numeric(5,2) NOT NULL, "usage_limit" integer NOT NULL, "current_uses" integer NOT NULL DEFAULT '0', "expires_at" TIMESTAMP NOT NULL, "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "UQ_2f096c406a9d9d5b8ce204190c3" UNIQUE ("code"), CONSTRAINT "PK_c7b4f01710fda5afa056a2b4a35" PRIMARY KEY ("id")); COMMENT ON COLUMN "promo_codes"."discount" IS 'Discount percentage (0-100)'`);
        await queryRunner.query(`CREATE UNIQUE INDEX "IDX_2f096c406a9d9d5b8ce204190c" ON "promo_codes" ("code") `);
        await queryRunner.query(`ALTER TABLE "activations" ADD CONSTRAINT "FK_ee1e3b5de9e79d35880669655db" FOREIGN KEY ("promo_code_id") REFERENCES "promo_codes"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "activations" DROP CONSTRAINT "FK_ee1e3b5de9e79d35880669655db"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_2f096c406a9d9d5b8ce204190c"`);
        await queryRunner.query(`DROP TABLE "promo_codes"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_40031be44895b44d7aeae7b293"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_61e0a83d956626d17b494288ac"`);
        await queryRunner.query(`DROP TABLE "activations"`);
    }

}
