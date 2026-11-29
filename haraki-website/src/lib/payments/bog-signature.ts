/**
 * Bank of Georgia callback signature verification.
 * Kept free of framework imports so it can be unit-tested with plain Node (see tests/).
 *
 * BOG signs the RAW request body with SHA256withRSA and sends the base64 signature in the
 * `Callback-Signature` header. The public key is published in the BOG Payments API docs.
 * TODO(bog): confirm header name and algorithm against https://api.bog.ge/docs/en/payments/
 */
import { createPublicKey, createVerify } from "node:crypto";

/** Accepts a PEM with real newlines or with literal "\n" (common when stored in env vars). */
export function normalizePem(pem: string) {
  return pem.replace(/\\n/g, "\n").trim();
}

export function verifyBogSignature(rawBody: string, signatureBase64: string | null | undefined, publicKeyPem: string): boolean {
  if (!signatureBase64 || !publicKeyPem) return false;
  try {
    const key = createPublicKey(normalizePem(publicKeyPem));
    const verifier = createVerify("RSA-SHA256");
    verifier.update(rawBody, "utf8");
    verifier.end();
    return verifier.verify(key, Buffer.from(signatureBase64.trim(), "base64"));
  } catch {
    return false;
  }
}
