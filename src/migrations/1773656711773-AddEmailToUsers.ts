import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddEmailToUsers1773656711773 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    // Step 1: add column nullable
    await queryRunner.query(`
          ALTER TABLE "users"
          ADD COLUMN IF NOT EXISTS "email" varchar
        `);

    // Step 2: fill existing records
    await queryRunner.query(`
          UPDATE "users"
          SET "email" = username || '@local.user'
          WHERE email IS NULL
        `);

    // Step 3: make column NOT NULL
    await queryRunner.query(`
          ALTER TABLE "users"
          ALTER COLUMN "email" SET NOT NULL
        `);

    // Step 4: add unique constraint
    await queryRunner.query(`
          ALTER TABLE "users"
          ADD CONSTRAINT "UQ_users_email" UNIQUE ("email")
        `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "users" DROP CONSTRAINT "UQ_users_email"`,
    );
    await queryRunner.query(`ALTER TABLE "users" DROP COLUMN "email"`);
  }
}
