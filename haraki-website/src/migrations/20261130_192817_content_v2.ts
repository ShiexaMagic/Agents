import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_events_date_tz" AS ENUM('Asia/Tbilisi');
  CREATE TYPE "public"."enum_events_series" AS ENUM('opus', 'screen-sounds', 'projection-24', 'concert', 'reading', 'other');
  CREATE TYPE "public"."enum_events_page_series_key" AS ENUM('opus', 'screen-sounds', 'projection-24', 'concert', 'reading', 'other');
  ALTER TYPE "public"."enum_team_members_group" ADD VALUE 'creative' BEFORE 'teachers';
  CREATE TABLE "performances_show_dates_locales" (
  	"note" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "team_members_group" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum_team_members_group",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "about_page_tours" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "about_page_tours_locales" (
  	"text" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "about_page_awards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "about_page_awards_locales" (
  	"text" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "events_page_series" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"key" "enum_events_page_series_key" NOT NULL
  );
  
  CREATE TABLE "events_page_series_locales" (
  	"title" varchar NOT NULL,
  	"text" varchar,
  	"price" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "events_page" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"seed_key" varchar,
  	"seed_source_hash" varchar,
  	"seed_content_hash" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "events_page_locales" (
  	"title" varchar,
  	"intro" varchar,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "seed_state" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"keys" jsonb,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  DROP INDEX "events__order_idx";
  ALTER TABLE "performances" ALTER COLUMN "cover_id" DROP NOT NULL;
  ALTER TABLE "performances_show_dates" ADD COLUMN "time_unknown" boolean;
  ALTER TABLE "performances" ADD COLUMN "seed_key" varchar;
  ALTER TABLE "performances" ADD COLUMN "seed_source_hash" varchar;
  ALTER TABLE "performances" ADD COLUMN "seed_content_hash" varchar;
  ALTER TABLE "performances_locales" ADD COLUMN "supporters" varchar;
  ALTER TABLE "performances_locales" ADD COLUMN "cycle" varchar;
  ALTER TABLE "events" ADD COLUMN "date" timestamp(3) with time zone;
  ALTER TABLE "events" ADD COLUMN "date_tz" "enum_events_date_tz" DEFAULT 'Asia/Tbilisi';
  ALTER TABLE "events" ADD COLUMN "time_unknown" boolean;
  ALTER TABLE "events" ADD COLUMN "ticket_url" varchar;
  ALTER TABLE "events" ADD COLUMN "link" varchar;
  ALTER TABLE "events" ADD COLUMN "series" "enum_events_series" DEFAULT 'concert' NOT NULL;
  ALTER TABLE "events" ADD COLUMN "seed_key" varchar;
  ALTER TABLE "events" ADD COLUMN "seed_source_hash" varchar;
  ALTER TABLE "events" ADD COLUMN "seed_content_hash" varchar;
  ALTER TABLE "events_locales" ADD COLUMN "date_note" varchar;
  ALTER TABLE "events_locales" ADD COLUMN "price" varchar;
  ALTER TABLE "team_members" ADD COLUMN "seed_key" varchar;
  ALTER TABLE "team_members" ADD COLUMN "seed_source_hash" varchar;
  ALTER TABLE "team_members" ADD COLUMN "seed_content_hash" varchar;
  ALTER TABLE "courses" ADD COLUMN "seed_key" varchar;
  ALTER TABLE "courses" ADD COLUMN "seed_source_hash" varchar;
  ALTER TABLE "courses" ADD COLUMN "seed_content_hash" varchar;
  ALTER TABLE "gallery_photos" ADD COLUMN "seed_key" varchar;
  ALTER TABLE "gallery_photos" ADD COLUMN "seed_source_hash" varchar;
  ALTER TABLE "gallery_photos" ADD COLUMN "seed_content_hash" varchar;
  ALTER TABLE "videos" ADD COLUMN "seed_key" varchar;
  ALTER TABLE "videos" ADD COLUMN "seed_source_hash" varchar;
  ALTER TABLE "videos" ADD COLUMN "seed_content_hash" varchar;
  ALTER TABLE "products" ADD COLUMN "seed_key" varchar;
  ALTER TABLE "products" ADD COLUMN "seed_source_hash" varchar;
  ALTER TABLE "products" ADD COLUMN "seed_content_hash" varchar;
  ALTER TABLE "home_page" ADD COLUMN "seed_key" varchar;
  ALTER TABLE "home_page" ADD COLUMN "seed_source_hash" varchar;
  ALTER TABLE "home_page" ADD COLUMN "seed_content_hash" varchar;
  ALTER TABLE "about_page" ADD COLUMN "seed_key" varchar;
  ALTER TABLE "about_page" ADD COLUMN "seed_source_hash" varchar;
  ALTER TABLE "about_page" ADD COLUMN "seed_content_hash" varchar;
  ALTER TABLE "school_page" ADD COLUMN "applications_open" boolean DEFAULT false;
  ALTER TABLE "school_page" ADD COLUMN "seed_key" varchar;
  ALTER TABLE "school_page" ADD COLUMN "seed_source_hash" varchar;
  ALTER TABLE "school_page" ADD COLUMN "seed_content_hash" varchar;
  ALTER TABLE "school_page_locales" ADD COLUMN "applications_note" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "seed_key" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "seed_source_hash" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "seed_content_hash" varchar;
  ALTER TABLE "seo" ADD COLUMN "seed_key" varchar;
  ALTER TABLE "seo" ADD COLUMN "seed_source_hash" varchar;
  ALTER TABLE "seo" ADD COLUMN "seed_content_hash" varchar;
  ALTER TABLE "performances_show_dates_locales" ADD CONSTRAINT "performances_show_dates_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."performances_show_dates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "team_members_group" ADD CONSTRAINT "team_members_group_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."team_members"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_page_tours" ADD CONSTRAINT "about_page_tours_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_page_tours_locales" ADD CONSTRAINT "about_page_tours_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about_page_tours"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_page_awards" ADD CONSTRAINT "about_page_awards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_page_awards_locales" ADD CONSTRAINT "about_page_awards_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about_page_awards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "events_page_series" ADD CONSTRAINT "events_page_series_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."events_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "events_page_series_locales" ADD CONSTRAINT "events_page_series_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."events_page_series"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "events_page_locales" ADD CONSTRAINT "events_page_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."events_page"("id") ON DELETE cascade ON UPDATE no action;
  CREATE UNIQUE INDEX "performances_show_dates_locales_locale_parent_id_unique" ON "performances_show_dates_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "performances_show_dates_locales_parent_id_idx" ON "performances_show_dates_locales" USING btree ("_parent_id");
  CREATE INDEX "team_members_group_order_idx" ON "team_members_group" USING btree ("order");
  CREATE INDEX "team_members_group_parent_idx" ON "team_members_group" USING btree ("parent_id");
  CREATE INDEX "about_page_tours_order_idx" ON "about_page_tours" USING btree ("_order");
  CREATE INDEX "about_page_tours_parent_id_idx" ON "about_page_tours" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "about_page_tours_locales_locale_parent_id_unique" ON "about_page_tours_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "about_page_tours_locales_parent_id_idx" ON "about_page_tours_locales" USING btree ("_parent_id");
  CREATE INDEX "about_page_awards_order_idx" ON "about_page_awards" USING btree ("_order");
  CREATE INDEX "about_page_awards_parent_id_idx" ON "about_page_awards" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "about_page_awards_locales_locale_parent_id_unique" ON "about_page_awards_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "about_page_awards_locales_parent_id_idx" ON "about_page_awards_locales" USING btree ("_parent_id");
  CREATE INDEX "events_page_series_order_idx" ON "events_page_series" USING btree ("_order");
  CREATE INDEX "events_page_series_parent_id_idx" ON "events_page_series" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "events_page_series_locales_locale_parent_id_unique" ON "events_page_series_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "events_page_series_locales_parent_id_idx" ON "events_page_series_locales" USING btree ("_parent_id");
  CREATE INDEX "events_page_seed_seed_key_idx" ON "events_page" USING btree ("seed_key");
  CREATE UNIQUE INDEX "events_page_locales_locale_parent_id_unique" ON "events_page_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "events_page_locales_parent_id_idx" ON "events_page_locales" USING btree ("_parent_id");
  CREATE INDEX "performances_seed_seed_key_idx" ON "performances" USING btree ("seed_key");
  CREATE INDEX "events_seed_seed_key_idx" ON "events" USING btree ("seed_key");
  CREATE INDEX "team_members_seed_seed_key_idx" ON "team_members" USING btree ("seed_key");
  CREATE INDEX "courses_seed_seed_key_idx" ON "courses" USING btree ("seed_key");
  CREATE INDEX "gallery_photos_seed_seed_key_idx" ON "gallery_photos" USING btree ("seed_key");
  CREATE INDEX "videos_seed_seed_key_idx" ON "videos" USING btree ("seed_key");
  CREATE INDEX "products_seed_seed_key_idx" ON "products" USING btree ("seed_key");
  CREATE INDEX "home_page_seed_seed_key_idx" ON "home_page" USING btree ("seed_key");
  CREATE INDEX "about_page_seed_seed_key_idx" ON "about_page" USING btree ("seed_key");
  CREATE INDEX "school_page_seed_seed_key_idx" ON "school_page" USING btree ("seed_key");
  CREATE INDEX "site_settings_seed_seed_key_idx" ON "site_settings" USING btree ("seed_key");
  CREATE INDEX "seo_seed_seed_key_idx" ON "seo" USING btree ("seed_key");
  ALTER TABLE "events" DROP COLUMN "_order";
  ALTER TABLE "team_members" DROP COLUMN "group";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "performances_show_dates_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "team_members_group" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "about_page_tours" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "about_page_tours_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "about_page_awards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "about_page_awards_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "events_page_series" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "events_page_series_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "events_page" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "events_page_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "seed_state" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "performances_show_dates_locales" CASCADE;
  DROP TABLE "team_members_group" CASCADE;
  DROP TABLE "about_page_tours" CASCADE;
  DROP TABLE "about_page_tours_locales" CASCADE;
  DROP TABLE "about_page_awards" CASCADE;
  DROP TABLE "about_page_awards_locales" CASCADE;
  DROP TABLE "events_page_series" CASCADE;
  DROP TABLE "events_page_series_locales" CASCADE;
  DROP TABLE "events_page" CASCADE;
  DROP TABLE "events_page_locales" CASCADE;
  DROP TABLE "seed_state" CASCADE;
  ALTER TABLE "team_members" ALTER COLUMN "group" SET DATA TYPE text;
  ALTER TABLE "team_members" ALTER COLUMN "group" SET DEFAULT 'ensemble'::text;
  DROP TYPE "public"."enum_team_members_group";
  CREATE TYPE "public"."enum_team_members_group" AS ENUM('founders', 'ensemble', 'guest-directors', 'teachers');
  ALTER TABLE "team_members" ALTER COLUMN "group" SET DEFAULT 'ensemble'::"public"."enum_team_members_group";
  ALTER TABLE "team_members" ALTER COLUMN "group" SET DATA TYPE "public"."enum_team_members_group" USING "group"::"public"."enum_team_members_group";
  DROP INDEX "performances_seed_seed_key_idx";
  DROP INDEX "events_seed_seed_key_idx";
  DROP INDEX "team_members_seed_seed_key_idx";
  DROP INDEX "courses_seed_seed_key_idx";
  DROP INDEX "gallery_photos_seed_seed_key_idx";
  DROP INDEX "videos_seed_seed_key_idx";
  DROP INDEX "products_seed_seed_key_idx";
  DROP INDEX "home_page_seed_seed_key_idx";
  DROP INDEX "about_page_seed_seed_key_idx";
  DROP INDEX "school_page_seed_seed_key_idx";
  DROP INDEX "site_settings_seed_seed_key_idx";
  DROP INDEX "seo_seed_seed_key_idx";
  ALTER TABLE "performances" ALTER COLUMN "cover_id" SET NOT NULL;
  ALTER TABLE "events" ADD COLUMN "_order" varchar;
  ALTER TABLE "team_members" ADD COLUMN "group" "enum_team_members_group" DEFAULT 'ensemble' NOT NULL;
  CREATE INDEX "events__order_idx" ON "events" USING btree ("_order");
  ALTER TABLE "performances_show_dates" DROP COLUMN "time_unknown";
  ALTER TABLE "performances" DROP COLUMN "seed_key";
  ALTER TABLE "performances" DROP COLUMN "seed_source_hash";
  ALTER TABLE "performances" DROP COLUMN "seed_content_hash";
  ALTER TABLE "performances_locales" DROP COLUMN "supporters";
  ALTER TABLE "performances_locales" DROP COLUMN "cycle";
  ALTER TABLE "events" DROP COLUMN "date";
  ALTER TABLE "events" DROP COLUMN "date_tz";
  ALTER TABLE "events" DROP COLUMN "time_unknown";
  ALTER TABLE "events" DROP COLUMN "ticket_url";
  ALTER TABLE "events" DROP COLUMN "link";
  ALTER TABLE "events" DROP COLUMN "series";
  ALTER TABLE "events" DROP COLUMN "seed_key";
  ALTER TABLE "events" DROP COLUMN "seed_source_hash";
  ALTER TABLE "events" DROP COLUMN "seed_content_hash";
  ALTER TABLE "events_locales" DROP COLUMN "date_note";
  ALTER TABLE "events_locales" DROP COLUMN "price";
  ALTER TABLE "team_members" DROP COLUMN "seed_key";
  ALTER TABLE "team_members" DROP COLUMN "seed_source_hash";
  ALTER TABLE "team_members" DROP COLUMN "seed_content_hash";
  ALTER TABLE "courses" DROP COLUMN "seed_key";
  ALTER TABLE "courses" DROP COLUMN "seed_source_hash";
  ALTER TABLE "courses" DROP COLUMN "seed_content_hash";
  ALTER TABLE "gallery_photos" DROP COLUMN "seed_key";
  ALTER TABLE "gallery_photos" DROP COLUMN "seed_source_hash";
  ALTER TABLE "gallery_photos" DROP COLUMN "seed_content_hash";
  ALTER TABLE "videos" DROP COLUMN "seed_key";
  ALTER TABLE "videos" DROP COLUMN "seed_source_hash";
  ALTER TABLE "videos" DROP COLUMN "seed_content_hash";
  ALTER TABLE "products" DROP COLUMN "seed_key";
  ALTER TABLE "products" DROP COLUMN "seed_source_hash";
  ALTER TABLE "products" DROP COLUMN "seed_content_hash";
  ALTER TABLE "home_page" DROP COLUMN "seed_key";
  ALTER TABLE "home_page" DROP COLUMN "seed_source_hash";
  ALTER TABLE "home_page" DROP COLUMN "seed_content_hash";
  ALTER TABLE "about_page" DROP COLUMN "seed_key";
  ALTER TABLE "about_page" DROP COLUMN "seed_source_hash";
  ALTER TABLE "about_page" DROP COLUMN "seed_content_hash";
  ALTER TABLE "school_page" DROP COLUMN "applications_open";
  ALTER TABLE "school_page" DROP COLUMN "seed_key";
  ALTER TABLE "school_page" DROP COLUMN "seed_source_hash";
  ALTER TABLE "school_page" DROP COLUMN "seed_content_hash";
  ALTER TABLE "school_page_locales" DROP COLUMN "applications_note";
  ALTER TABLE "site_settings" DROP COLUMN "seed_key";
  ALTER TABLE "site_settings" DROP COLUMN "seed_source_hash";
  ALTER TABLE "site_settings" DROP COLUMN "seed_content_hash";
  ALTER TABLE "seo" DROP COLUMN "seed_key";
  ALTER TABLE "seo" DROP COLUMN "seed_source_hash";
  ALTER TABLE "seo" DROP COLUMN "seed_content_hash";
  DROP TYPE "public"."enum_events_date_tz";
  DROP TYPE "public"."enum_events_series";
  DROP TYPE "public"."enum_events_page_series_key";`)
}
