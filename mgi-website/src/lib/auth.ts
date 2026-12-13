import { createHash } from 'node:crypto';
import { cookies } from 'next/headers';

const COOKIE = 'mgi_admin';
const password = process.env.ADMIN_PASSWORD || (process.env.NODE_ENV === 'development' ? 'admin' : '');
const token = () => createHash('sha256').update(`mgi-admin:${password}`).digest('hex');

export const adminConfigured = () => Boolean(password);

export async function isAdmin() {
  if (!password) return false;
  return (await cookies()).get(COOKIE)?.value === token();
}

export async function logIn(attempt: string) {
  if (!password || attempt !== password) return false;
  (await cookies()).set(COOKIE, token(), { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', path: '/', maxAge: 60 * 60 * 24 * 30 });
  return true;
}

export async function logOut() {
  (await cookies()).delete(COOKIE);
}
