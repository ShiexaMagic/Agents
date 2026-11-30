import path from "node:path";
import { fileURLToPath } from "node:url";
import { postgresAdapter } from "@payloadcms/db-postgres";
import { resendAdapter } from "@payloadcms/email-resend";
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
import { AboutPage, EventsPage, HomePage, SchoolPage, SeedState, Seo } from "./payload/globals/Pages";
import { SiteSettings } from "./payload/globals/SiteSettings";
import { ka } from "./payload/i18n/ka";
import { lexicalEditorWithGeorgian } from "./payload/i18n/lexical-ka";
import { migrations } from "./migrations";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

const blobToken = process.env.BLOB_READ_WRITE_TOKEN || "";
const blobTokenValid = /^vercel_blob_rw_[a-z\d]+_[a-z\d]+$/i.test(blobToken);
if (blobToken && !blobTokenValid) {
  console.error("[payload] BLOB_READ_WRITE_TOKEN has an unexpected format — Vercel Blob storage is DISABLED.");
}

/** Never run a production server with a guessable secret. A fixed fallback is used only for local dev/builds. */
function payloadSecret() {
  if (process.env.PAYLOAD_SECRET) return process.env.PAYLOAD_SECRET;
  const productionRuntime = process.env.NODE_ENV === "production" && process.env.NEXT_PHASE !== "phase-production-build";
  if (productionRuntime) throw new Error("PAYLOAD_SECRET is not set — see .env.example.");
  return "dev-only-insecure-secret-change-me";
}

/**
 * Origins whose browser requests may use the admin login cookie (CSRF allow-list): the public site
 * URL plus every address Vercel serves this project on (production alias, branch and deployment URLs),
 * so the admin works whichever of the project's addresses it was opened on.
 */
const trustedOrigins = [
  siteUrl,
  ...["VERCEL_PROJECT_PRODUCTION_URL", "VERCEL_BRANCH_URL", "VERCEL_URL"]
    .map((name) => process.env[name])
    .filter((host): host is string => Boolean(host))
    .map((host) => `https://${host}`),
  ...(process.env.NODE_ENV === "production" ? [] : ["http://localhost:3000"]),
];

export default buildConfig({
  // No serverURL: the admin then calls the API on the address it was opened on (same origin), so the
  // login cookie is always sent. Public absolute URLs come from siteUrl (src/lib/site-url.ts).
  csrf: [...new Set(trustedOrigins)],
  cors: [...new Set(trustedOrigins)],
  secret: payloadSecret(),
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
    // No Gravatar requests (privacy, and they fail on restricted networks).
    avatar: "default",
    timezones: {
      supportedTimezones: [{ label: "Tbilisi (GMT+4)", value: "Asia/Tbilisi" }],
      defaultTimezone: "Asia/Tbilisi",
    },
  },
  collections: [Performances, Events, TeamMembers, Courses, GalleryPhotos, Videos, Media, Products, Orders, EnrollmentRequests, ContactMessages, Users],
  globals: [HomePage, AboutPage, SchoolPage, EventsPage, SiteSettings, Seo, SeedState],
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
  editor: lexicalEditorWithGeorgian(),
  db: postgresAdapter({
    // DATABASE_URI is ours; DATABASE_URL / POSTGRES_URL are what the Neon integration on Vercel sets.
    pool: {
      connectionString:
        process.env.DATABASE_URI || process.env.DATABASE_URL || process.env.POSTGRES_URL || "",
    },
    // Schema changes are applied ONLY through committed migrations (src/migrations), never "push".
    push: false,
    migrationDir: path.resolve(dirname, "migrations"),
    prodMigrations: process.env.PAYLOAD_RUN_MIGRATIONS_ON_INIT === "true" ? migrations : undefined,
  }),
  sharp,
  plugins: [
    // Production media storage (Vercel Blob). The adapter only works with a classic read/write token
    // ("vercel_blob_rw_<store>_<secret>", env BLOB_READ_WRITE_TOKEN). Without a valid token files go to
    // local disk (./media) — fine locally, but NOT persistent on Vercel (see README → Deployment).
    vercelBlobStorage({
      enabled: blobTokenValid,
      // Keep the DB schema identical with or without a token: the plugin always adds its hidden
      // `prefix` / `_objectKey` fields to media, so committed migrations match both modes.
      alwaysInsertFields: true,
      // Files are public: serve them straight from the Blob CDN instead of through the CMS API.
      collections: { media: { disablePayloadAccessControl: true } },
      token: blobTokenValid ? blobToken : "",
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
