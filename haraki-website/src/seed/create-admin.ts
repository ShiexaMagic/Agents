/**
 * Creates the first admin user from ADMIN_EMAIL / ADMIN_PASSWORD (never hard-coded).
 *   ADMIN_EMAIL=… ADMIN_PASSWORD=… npm run create-admin
 * Safe to run repeatedly: an existing user with that email is left unchanged.
 */
import config from "@payload-config";
import { getPayload, type Payload } from "payload";

export async function ensureAdmin(payload: Payload) {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  if (!email || !password) {
    const { totalDocs } = await payload.count({ collection: "users" });
    console.log(
      totalDocs
        ? `[admin] ADMIN_EMAIL / ADMIN_PASSWORD not set — ${totalDocs} user(s) already exist, nothing to do.`
        : "[admin] WARNING: no users exist and ADMIN_EMAIL / ADMIN_PASSWORD are not set — nobody can log in to /admin yet.",
    );
    return;
  }
  const existing = await payload.find({ collection: "users", where: { email: { equals: email } }, limit: 1, depth: 0 });
  if (existing.docs[0]) {
    console.log(`[admin] ${email} already exists — unchanged.`);
    return;
  }
  if (password.length < 10) {
    console.error(`[admin] ERROR: ADMIN_PASSWORD must be at least 10 characters — admin ${email} NOT created.`);
    return;
  }
  await payload.create({ collection: "users", data: { email, password, name: "Admin", role: "admin" } });
  console.log(`[admin] created admin user ${email}`);
}

// Run directly: `payload run src/seed/create-admin.ts`
if (process.argv.some((a) => a.endsWith("create-admin.ts"))) {
  const payload = await getPayload({ config });
  await ensureAdmin(payload);
  process.exit(0);
}
