import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "events_page_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"media_id" integer
  );
  
  ALTER TABLE "events" ADD COLUMN "image_id" integer;
  ALTER TABLE "events" ADD COLUMN "poster_id" integer;
  ALTER TABLE "media_locales" ADD COLUMN "credit" varchar;
  ALTER TABLE "events_page_series" ADD COLUMN "image_id" integer;
  ALTER TABLE "events_page_rels" ADD CONSTRAINT "events_page_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."events_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "events_page_rels" ADD CONSTRAINT "events_page_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "events_page_rels_order_idx" ON "events_page_rels" USING btree ("order");
  CREATE INDEX "events_page_rels_parent_idx" ON "events_page_rels" USING btree ("parent_id");
  CREATE INDEX "events_page_rels_path_idx" ON "events_page_rels" USING btree ("path");
  CREATE INDEX "events_page_rels_media_id_idx" ON "events_page_rels" USING btree ("media_id");
  ALTER TABLE "events" ADD CONSTRAINT "events_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "events" ADD CONSTRAINT "events_poster_id_media_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "events_page_series" ADD CONSTRAINT "events_page_series_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "events_image_idx" ON "events" USING btree ("image_id");
  CREATE INDEX "events_poster_idx" ON "events" USING btree ("poster_id");
  CREATE INDEX "events_page_series_image_idx" ON "events_page_series" USING btree ("image_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "events_page_rels" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "events_page_rels" CASCADE;
  ALTER TABLE "events" DROP CONSTRAINT "events_image_id_media_id_fk";
  
  ALTER TABLE "events" DROP CONSTRAINT "events_poster_id_media_id_fk";
  
  ALTER TABLE "events_page_series" DROP CONSTRAINT "events_page_series_image_id_media_id_fk";
  
  DROP INDEX "events_image_idx";
  DROP INDEX "events_poster_idx";
  DROP INDEX "events_page_series_image_idx";
  ALTER TABLE "events" DROP COLUMN "image_id";
  ALTER TABLE "events" DROP COLUMN "poster_id";
  ALTER TABLE "media_locales" DROP COLUMN "credit";
  ALTER TABLE "events_page_series" DROP COLUMN "image_id";`)
}
