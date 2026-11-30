import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "performances" ADD COLUMN IF NOT EXISTS "seed_human_edited" boolean;
  ALTER TABLE "events" ADD COLUMN IF NOT EXISTS "seed_human_edited" boolean;
  ALTER TABLE "team_members" ADD COLUMN IF NOT EXISTS "seed_human_edited" boolean;
  ALTER TABLE "courses" ADD COLUMN IF NOT EXISTS "seed_human_edited" boolean;
  ALTER TABLE "gallery_photos" ADD COLUMN IF NOT EXISTS "seed_human_edited" boolean;
  ALTER TABLE "videos" ADD COLUMN IF NOT EXISTS "seed_human_edited" boolean;
  ALTER TABLE "products" ADD COLUMN IF NOT EXISTS "seed_human_edited" boolean;
  ALTER TABLE "home_page" ADD COLUMN IF NOT EXISTS "seed_human_edited" boolean;
  ALTER TABLE "about_page" ADD COLUMN IF NOT EXISTS "seed_human_edited" boolean;
  ALTER TABLE "school_page" ADD COLUMN IF NOT EXISTS "seed_human_edited" boolean;
  ALTER TABLE "events_page" ADD COLUMN IF NOT EXISTS "seed_human_edited" boolean;
  ALTER TABLE "site_settings" ADD COLUMN IF NOT EXISTS "seed_human_edited" boolean;
  ALTER TABLE "seo" ADD COLUMN IF NOT EXISTS "seed_human_edited" boolean;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "performances" DROP COLUMN IF EXISTS "seed_human_edited";
  ALTER TABLE "events" DROP COLUMN IF EXISTS "seed_human_edited";
  ALTER TABLE "team_members" DROP COLUMN IF EXISTS "seed_human_edited";
  ALTER TABLE "courses" DROP COLUMN IF EXISTS "seed_human_edited";
  ALTER TABLE "gallery_photos" DROP COLUMN IF EXISTS "seed_human_edited";
  ALTER TABLE "videos" DROP COLUMN IF EXISTS "seed_human_edited";
  ALTER TABLE "products" DROP COLUMN IF EXISTS "seed_human_edited";
  ALTER TABLE "home_page" DROP COLUMN IF EXISTS "seed_human_edited";
  ALTER TABLE "about_page" DROP COLUMN IF EXISTS "seed_human_edited";
  ALTER TABLE "school_page" DROP COLUMN IF EXISTS "seed_human_edited";
  ALTER TABLE "events_page" DROP COLUMN IF EXISTS "seed_human_edited";
  ALTER TABLE "site_settings" DROP COLUMN IF EXISTS "seed_human_edited";
  ALTER TABLE "seo" DROP COLUMN IF EXISTS "seed_human_edited";`)
}
