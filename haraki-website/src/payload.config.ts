import path from "node:path";
import { fileURLToPath } from "node:url";
import { postgresAdapter } from "@payloadcms/db-postgres";
import { resendAdapter } from "@payloadcms/email-resend";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { vercelBlobStorage } from "@payloadcms/storage-vercel-blob";
import { en } from "@payloadcms/translations/languages/en";
import { buildConfig } from "payload";
import sharp from "sharp";
import { siteUrl } from "./lib/site-url";
import { Courses } from "./payload/collections/Courses";
import { Events } from "./payload/collections/Events";
import { GalleryPhotos, Videos } from "./payload/collections/Gallery";
import { ContactMessages, EnrollmentRequests } from "./payload/collections/Inbox";
import { Media } from "./payload/collections/Media";
import { Orders } from "./payload/collections/Orders";
import { Performances } from "./payload/collections/Performances";
import { Products } from "./payload/collections/Products";
import { TeamMembers } from "./payload/collections/TeamMembers";
import { Users } from "./payload/collections/Users";
import { AboutPage, HomePage, SchoolPage, Seo } from "./payload/globals/Pages";
import { SiteSettings } from "./payload/globals/SiteSettings";
import { ka } from "./payload/i18n/ka";
import { migrations } from "./migrations";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

if (!process.env.PAYLOAD_SECRET && process.env.NODE_ENV === "production" && process.env.NEXT_PHASE !== "phase-production-build") {
  console.warn("[payload] PAYLOAD_SECRET is not set — set it in the environment (see .env.example).");
}

export default buildConfig({
  serverURL: siteUrl,
  secret: process.env.PAYLOAD_SECRET || "dev-only-insecure-secret-change-me",
  routes: { admin: "/admin", api: "/cms-api", graphQL: "/graphql", graphQLPlayground: "/graphql-playground" },
  admin: {
    user: Users.slug,
    importMap: { baseDir: dirname },
    meta: {
      title: "HARAKI — მართვის პანელი",
      titleSuffix: " · HARAKI — მართვის პანელი",
      description: "Theatre Company Haraki — admin",
      icons: [{ rel: "icon", type: "image/png", url: "/icon.png" }],
    },
    components: {
      graphics: { Logo: "@/payload/components/Brand#Logo", Icon: "@/payload/components/Brand#Icon" },
      beforeDashboard: ["@/payload/components/Dashboard#Dashboard"],
    },
    dateFormat: "dd.MM.yyyy HH:mm",
    timezones: {
      supportedTimezones: [{ label: "Tbilisi (GMT+4)", value: "Asia/Tbilisi" }],
      defaultTimezone: "Asia/Tbilisi",
    },
  },
  collections: [Performances, Events, TeamMembers, Courses, GalleryPhotos, Videos, Media, Products, Orders, EnrollmentRequests, ContactMessages, Users],
  globals: [HomePage, AboutPage, SchoolPage, SiteSettings, Seo],
  localization: {
    locales: [
      { code: "ka", label: "ქართული" },
      { code: "en", label: "English" },
    ],
    defaultLocale: "ka",
    fallback: true,
  },
  i18n: {
    // Admin UI language: Georgian by default, English selectable in the account settings.
    supportedLanguages: { ka, en } as never,
    fallbackLanguage: "ka" as never,
  },
  editor: lexicalEditor(),
  db: postgresAdapter({
    pool: { connectionString: process.env.DATABASE_URI || "" },
    // Schema changes are applied ONLY through committed migrations (src/migrations), never "push".
    push: false,
    migrationDir: path.resolve(dirname, "migrations"),
    prodMigrations: process.env.PAYLOAD_RUN_MIGRATIONS_ON_INIT === "true" ? migrations : undefined,
  }),
  sharp,
  plugins: [
    // Production media storage. Without the token, files are stored on local disk (./media).
    vercelBlobStorage({
      enabled: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
      collections: { media: true },
      token: process.env.BLOB_READ_WRITE_TOKEN || "",
    }),
  ],
  // Email is optional: only configured when RESEND_API_KEY exists, otherwise sending is skipped.
  email: process.env.RESEND_API_KEY
    ? resendAdapter({
        apiKey: process.env.RESEND_API_KEY,
        defaultFromAddress: process.env.EMAIL_FROM_ADDRESS || "no-reply@haraki.ge",
        defaultFromName: process.env.EMAIL_FROM_NAME || "Haraki Website",
      })
    : undefined,
  typescript: { outputFile: path.resolve(dirname, "payload-types.ts") },
  graphQL: { disable: true },
  telemetry: false,
});
